import {
  Text,
  StyleSheet,
  FlatList,
  View,
  Pressable,
  TouchableOpacity,
  Modal,
} from "react-native";
import React, { useState } from "react";
import NotificationCard from "@/components/organisms/Notifications/NotificationCard";
import { DateTime } from "luxon";
import { INotification, INotificationType } from "@/interfaces/notiifcation";
import EmptyFallback from "@/components/global/EmptyFallback";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchNotifications } from "@/services/notification.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import Spacer from "@/components/global/Spacer";
import FilterPill from "@/components/global/Filter";
import TopNavigation from "@/components/navigation/TopNavTabs";
import { Colors } from "@/constants/Colors";
import useNotifications from "@/hooks/useNotifications";

type FilterStatus = "all" | "read" | "unread";

interface FilterOption {
  value: FilterStatus;
  label: string;
}

interface FilterDropdownProps {
  isVisible: boolean;
  onClose: () => void;
  position: { x: number; y: number; width: number };
  currentFilter: FilterStatus;
  onSelectFilter: (status: FilterStatus) => void;
}

interface NotificationTemplateProps {
  notificationType: INotificationType;
  activeTabLabel: string;
  onTabChange: (tab: string) => void;
  tabLabels: string[];
  isTablet?: boolean;
}

const FILTER_OPTIONS: FilterOption[] = [
  { value: "all", label: "All" },
  { value: "read", label: "Read" },
  { value: "unread", label: "Unread" },
];

const FilterDropdown = ({
  isVisible,
  onClose,
  position,
  currentFilter,
  onSelectFilter,
}: FilterDropdownProps) => {
  if (!isVisible) return null;

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose} />

      <View
        style={[
          styles.filterDropdown,
          {
            top: position.y,
            left: position.x,
            width: position.width,
          },
        ]}
      >
        {FILTER_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.filterOption,
              currentFilter === option.value && styles.selectedFilterOption,
            ]}
            onPress={() => {
              onSelectFilter(option.value);
              onClose();
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: currentFilter === option.value }}
            accessibilityLabel={`Filter by ${option.label} notifications`}
          >
            <Text
              style={[
                styles.filterOptionText,
                currentFilter === option.value && styles.selectedFilterText,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </Modal>
  );
};

const getDisplayDate = (dateString: string) => {
  const now = DateTime.now();
  const date = DateTime.fromISO(dateString);

  const fullDate = date.toFormat("MMMM d, yyyy");

  if (date.hasSame(now, "day")) {
    return `Today, ${fullDate}`;
  } else if (date.hasSame(now.minus({ days: 1 }), "day")) {
    return `Yesterday, ${fullDate}`;
  } else {
    return fullDate;
  }
};

const NotificationTemplate = ({
  notificationType,
  activeTabLabel,
  onTabChange,
  tabLabels,
  isTablet,
}: NotificationTemplateProps) => {
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [filterPosition, setFilterPosition] = useState({
    x: 0,
    y: 0,
    width: 0,
  });
  const queryClient = useQueryClient();
  const { refreshUnreadCount } = useNotifications();

  const {
    data: results,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["notifications", notificationType],
    queryFn: () => fetchNotifications({ type: notificationType }),
  });

  const apiNotifications =
    results?.data?.map((item) => ({
      id: item.id,
      title: item.title,
      body: item.body,
      type: item.type as INotificationType,
      isRead: item.isRead,
      readAt: item.readAt,
      createdAt: item.createdAt,
      data: item.data,
    })) || [];

  const filteredNotifications = apiNotifications.filter((notification) => {
    if (filterStatus === "all") return true;
    if (filterStatus === "read") return notification.isRead;
    if (filterStatus === "unread") return !notification.isRead;
    return true;
  });

  const hasFilteredNotifications = filteredNotifications.length > 0;

  const groupedNotifications = filteredNotifications.reduce(
    (acc, notification) => {
      const displayDate = getDisplayDate(notification.createdAt);
      if (!acc[displayDate]) {
        acc[displayDate] = [];
      }
      acc[displayDate].push(notification);
      return acc;
    },
    {} as Record<string, INotification[]>
  );

  const sortedDates = Object.keys(groupedNotifications).sort((a, b) => {
    const dateA = DateTime.fromISO(groupedNotifications[a][0].createdAt);
    const dateB = DateTime.fromISO(groupedNotifications[b][0].createdAt);
    return dateB.toMillis() - dateA.toMillis();
  });

  // Add an empty state component if filtered notifications are empty
  // but we have some notifications overall (meaning a filter was applied and returned no results)
  const shouldShowEmptyFilterState =
    !hasFilteredNotifications && apiNotifications.length > 0;

  const flatListData = [
    { type: "filter", id: "filter" },
    { type: "tabs", id: "tabs" },
    ...(shouldShowEmptyFilterState
      ? [{ type: "empty-filter", id: "empty-filter" }]
      : hasFilteredNotifications
        ? sortedDates.flatMap((date) => [
            { type: "header", id: `header-${date}`, date },
            ...groupedNotifications[date].map((notif) => ({
              type: "notification",
              id: notif.id!,
              data: notif,
            })),
          ])
        : []),
  ];

  const handleFilterPress = (event: any) => {
    event.target.measure(
      (
        x: number,
        y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number
      ) => {
        setFilterPosition({
          x: pageX,
          y: pageY + height,
          width: width,
        });
      }
    );
    setIsFilterVisible(true);
  };

  const handleFilterSelect = (status: FilterStatus) => {
    setFilterStatus(status);
    setIsFilterVisible(false);
  };

  const handleNotificationRead = () => {
    // Refresh the notification list and unread count when a notification is read
    refetch();
    refreshUnreadCount();
  };

  const getSelectedFilterLabel = () => {
    const filterOption = FILTER_OPTIONS.find(
      (option) => option.value === filterStatus
    );
    return filterOption ? filterOption.label : null;
  };

  const renderItem = ({
    item,
  }: {
    item: {
      type: string;
      id: string;
      date?: string;
      data?: INotification;
    };
  }) => {
    switch (item.type) {
      case "filter":
        return (
          <View style={styles.filterContainer}>
            <Spacer />
            <FilterPill
              wrapperStyle={styles.filterPill}
              onPress={handleFilterPress}
              selectedFilter={
                filterStatus !== "all" ? getSelectedFilterLabel() : undefined
              }
            />
            <FilterDropdown
              isVisible={isFilterVisible}
              onClose={() => setIsFilterVisible(false)}
              position={filterPosition}
              currentFilter={filterStatus}
              onSelectFilter={handleFilterSelect}
            />
          </View>
        );
      case "tabs":
        return (
          <TopNavigation
            tabs={tabLabels}
            activeTab={activeTabLabel}
            setActiveTab={onTabChange}
            wrapperStyle={[
              isTablet ? styles.tabletNavigation : undefined,
              styles.topNav,
            ]}
          >
            <View style={{ marginBottom: 10 }} />
          </TopNavigation>
        );
      case "empty-filter":
        return (
          <View style={styles.emptyStateContainer}>
            <EmptyFallback
              title={
                filterStatus === "all"
                  ? "No notifications available"
                  : filterStatus === "read"
                    ? "No read notifications"
                    : "No unread notifications"
              }
              message={
                filterStatus === "all"
                  ? "All your notifications will appear here"
                  : filterStatus === "read"
                    ? "You don't have any read notifications"
                    : "You don't have any unread notifications"
              }
            />
          </View>
        );
      case "header":
        return <Text style={styles.dateHeader}>{item.date}</Text>;
      case "notification":
        if (isPending) {
          return (
            <FullScreenLoader
              heading=""
              size="small"
              loadingText=""
              hideLoadingText
            />
          );
        }
        if (isError) {
          return (
            <ErrorFallback
              title="Error"
              message="Failed to load notifications"
            />
          );
        }
        if (!item.data) {
          return (
            <EmptyFallback
              title={
                filterStatus === "all"
                  ? "No notifications available"
                  : filterStatus === "read"
                    ? "No read notifications"
                    : "No unread notifications"
              }
              message={
                filterStatus === "all"
                  ? "All your notifications will appear here"
                  : filterStatus === "read"
                    ? "You don't have any read notifications"
                    : "You don't have any unread notifications"
              }
            />
          );
        } else {
          // Only auto-mark as read when the filter is not set to "unread"
          const autoMarkAsRead = filterStatus !== "unread";
          return (
            <NotificationCard
              notification={item.data}
              onRead={handleNotificationRead}
              autoMarkAsRead={autoMarkAsRead}
            />
          );
        }

      default:
        return null;
    }
  };

  return (
    <FlatList
      data={flatListData}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
      ListEmptyComponent={
        isPending ? (
          <FullScreenLoader heading="" size="small" loadingText="" />
        ) : isError ? (
          <ErrorFallback title="Error" message="Failed to load notifications" />
        ) : (
          <EmptyFallback
            title={
              filterStatus === "all"
                ? "No notifications available"
                : filterStatus === "read"
                  ? "No read notifications"
                  : "No unread notifications"
            }
            message={
              filterStatus === "all"
                ? "All your notifications will appear here"
                : filterStatus === "read"
                  ? "You don't have any read notifications"
                  : "You don't have any unread notifications"
            }
          />
        )
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
    paddingHorizontal: 15,
    gap: 10,
  },
  topNav: {
    zIndex: 10,
    backgroundColor: Colors.light.background,
  },
  mobileNav: {},
  dateHeader: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 15,
    marginBottom: 5,
    paddingHorizontal: 15,
  },
  filterContainer: {
    position: "relative",
  },
  filterPill: {
    width: "100%",
    marginBottom: 10,
  },
  tabletNavigation: {
    paddingHorizontal: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  filterDropdown: {
    position: "absolute",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 100,
  },
  filterOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  selectedFilterOption: {
    backgroundColor: Colors.light.primary + "10",
  },
  filterOptionText: {
    fontSize: 14,
  },
  selectedFilterText: {
    fontWeight: "600",
    color: Colors.light.primary,
  },
  emptyStateContainer: {
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default NotificationTemplate;
