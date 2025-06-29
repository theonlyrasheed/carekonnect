import React from "react";

export const useScrollView = (ref?: any) => {
  const scrollRef = React.useRef(ref?.current);

  const onScrollToTop = () => {
    scrollRef.current?.scrollTo?.({
      y: 0,
      animated: true,
    });
  };
  const onScrollToBottom = () => {
    scrollRef.current?.scrollToEnd?.({ animated: true });
  };

  React.useEffect(() => {
    onScrollToTop();
  }, []);

  return { scrollRef, ref: ref || scrollRef, onScrollToTop, onScrollToBottom };
};
``;
