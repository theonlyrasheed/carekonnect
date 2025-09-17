import * as Sharing from "expo-sharing";
import React, { useState } from "react";
import RNHTMLtoPDF from "react-native-html-to-pdf";

import { Colors } from "@/constants/Colors";
import { LOGO_BASE64 } from "@/constants/logo-base-64";
import useToast from "@/hooks/useToast";
import { IAppointmentApi } from "@/interfaces/doctors";
import { formatCurrency } from "@/utils/currency";
import { formatDate, formatTime } from "@/utils/date";
import { Icon } from "@rneui/themed";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface AppointmentReceiptPDFProps {
  appointment: IAppointmentApi;
}

export default function AppointmentReceiptPDF({
  appointment,
}: AppointmentReceiptPDFProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { showErrorToast } = useToast();

  const patient = appointment?.user;
  const doctor = appointment?.doctor;
  const doctorName =
    `${doctor?.users?.firstName || ""} ${doctor?.users?.lastName || ""}`.trim();
  const clinicName = doctor?.clinicName || `${doctorName} Services`;
  const patientName =
    `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim();
  const appointmentDate = formatDate(appointment?.appointmentDate);
  const appointmentTime = `${formatTime(appointment?.startTime)} - ${formatTime(appointment?.endTime)}`;
  const amount = appointment?.fee || 0;
  const status = appointment?.status;

  const generateHTML = (): string => {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Appointment Receipt</title>
          <style>
            body {
              font-family: 'Helvetica', 'Arial', sans-serif;
              margin: 0;
              padding: 20px;
              background-color: #f8f9fa;
              color: #333;
            }
            .receipt-container {
              max-width: 800px;
              margin: 0 auto;
              background: white;
              border-radius: 12px;
              box-shadow: 0 4px 20px rgba(0,0,0,0.1);
              overflow: hidden;
            }
            .header {
              background: linear-gradient(135deg, ${Colors.light.primary} 0%, ${Colors.light.primary2} 100%);
              color: white;
              padding: 30px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
              font-weight: 600;
            }
            .header .subtitle {
              margin: 10px 0 0 0;
              font-size: 16px;
              opacity: 0.9;
            }
            .content {
              padding: 30px;
            }
            .section {
              margin-bottom: 25px;
              padding-bottom: 20px;
              border-bottom: 1px solid #eee;
            }
            .section:last-child {
              border-bottom: none;
              margin-bottom: 0;
            }
            .section-title {
              font-size: 18px;
              font-weight: 600;
              color: #2c3e50;
              margin-bottom: 15px;
              display: flex;
              align-items: center;
            }
            .section-title::before {
              content: '';
              width: 4px;
              height: 20px;
              background: linear-gradient(135deg, ${Colors.light.primary} 0%, ${Colors.GREEN.SIX} 80%);
              margin-right: 12px;
              border-radius: 2px;
            }
            .info-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }
            .info-item {
              display: flex;
              flex-direction: column;
            }
            .info-label {
              font-size: 12px;
              color: #7f8c8d;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 5px;
            }
            .info-value {
              font-size: 16px;
              color: #2c3e50;
              font-weight: 500;
            }
            .status-badge {
              display: inline-block;
              padding: 6px 16px;
              border-radius: 20px;
              font-size: 12px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .status-confirmed {
              background-color: #d4edda;
              color: #155724;
            }
            .status-completed {
              background-color: #d1ecf1;
              color: #0c5460;
            }
            .status-cancelled {
              background-color: #f8d7da;
              color: #721c24;
            }
            .amount-section {
              background: linear-gradient(135deg, ${Colors.light.background} 0%, ${Colors.light.secondary1} 100%);
              padding: 25px;
              border-radius: 8px;
              text-align: center;
              margin-top: 20px;
            }
            .amount-label {
              font-size: 14px;
              color: #6c757d;
              margin-bottom: 8px;
            }
            .amount-value {
              font-size: 32px;
              font-weight: 700;
              color: #2c3e50;
            }
            .footer {
              background: #f8f9fa;
              padding: 20px 30px;
              text-align: center;
              border-top: 1px solid #eee;
            }
            .footer-text {
              font-size: 12px;
              color: #6c757d;
              margin: 0;
            }
            .logo {
              width: 60%;
              height: 80px;
              margin: 0 auto 15px;
              display: block;
            }
            @media print {
              body { background-color: ${Colors.light.secondary1}; }
              .receipt-container { box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="receipt-container">
            <div class="header">
              <img src=${LOGO_BASE64} alt="CareKonnect Logo" class="logo" />
              <h1>Appointment Receipt</h1>
            </div>

            <div class="content">
              <div class="section">
                <div class="section-title">Appointment Details</div>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Appointment ID</div>
                    <div class="info-value">#${appointment?.id || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Date</div>
                    <div class="info-value">${appointmentDate || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Time</div>
                    <div class="info-value">${appointmentTime || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Status</div>
                    <div class="info-value">
                      <span class="status-badge status-${status?.toLowerCase() || "confirmed"}">
                        ${status || "Confirmed"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="section">
                <div class="section-title">Patient Information</div>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Full Name</div>
                    <div class="info-value">${patientName}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Consultation Type</div>
                    <div class="info-value">${appointment?.consultationType || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Notes</div>
                    <div class="info-value">${appointment.notes}</div>
                  </div>
                </div>
              </div>

              <div class="section">
                <div class="section-title">Doctor Information</div>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Doctor Name</div>
                    <div class="info-value">Dr. ${doctorName}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Clinic/Hospital</div>
                    <div class="info-value">${clinicName}</div>
                  </div>
                </div>
              </div>

              <div class="amount-section">
                <div class="amount-label">Total Amount</div>
                <div class="amount-value">${formatCurrency(amount)}</div>
              </div>
            </div>

            <div class="footer">
              <p class="footer-text">
                Thank you for choosing CareKonnect. This receipt serves as proof of your appointment booking.<br>
                For any questions or concerns, please contact our support team.
              </p>
              <p class="footer-text">
                Generated on ${currentDate} at ${currentTime}
              </p>
            </div>
          </div>
        </body>
      </html>
    `;

    return html;
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const html = generateHTML();

      const options: RNHTMLtoPDF.Options = {
        html,
        fileName: `Appointment_Receipt_${appointment?.id.slice(0, 3)}`,
        directory: "Documents",
        base64: false,
        width: 800,
        height: 1200,
        padding: 20,
      };

      const file = await RNHTMLtoPDF.convert(options);

      if (file && file.filePath) {
        if (await Sharing.isAvailableAsync()) {
          const fileUrl = `file://${file.filePath}`;
          await Sharing.shareAsync(fileUrl, {
            mimeType: "application/pdf",
            dialogTitle: "Open Receipt PDF",
            UTI: "com.adobe.pdf",
          });
        }
      } else {
        showErrorToast(
          "Error",
          "Failed to generate PDF - no file path returned"
        );
      }
    } catch (error) {
      console.error("PDF generation error:", error);

      let errorMessage = "Failed to generate PDF. Please try again.";
      if (error instanceof Error) {
        if (error.message.includes("permission")) {
          errorMessage = "Permission denied. Please check app permissions.";
        } else if (error.message.includes("storage")) {
          errorMessage = "Storage space insufficient. Please free up space.";
        } else if (error.message.includes("null")) {
          errorMessage = "PDF generation failed. Please try again.";
        }
      }

      showErrorToast("Error", errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View style={styles.buttonContainer}>
      {appointment && appointment.status?.toLowerCase() !== "pending" && (
        <TouchableOpacity onPress={generatePDF} disabled={isGenerating}>
          {isGenerating ? (
            <View style={styles.saveButton}>
              <ActivityIndicator size='small' color={Colors.GREEN.EIGHT} />
            </View>
          ) : (
            <View style={styles.saveButton}>
              <Icon name='download' size={20} color={Colors.GREEN.EIGHT} />
              <Text style={styles.saveButtonText}>
                Generate Payment Receipt
              </Text>
            </View>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },

  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },

  saveButtonText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "600",
  },

  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.GREEN.EIGHT,
    borderRadius: 8,
  },

  secondaryButtonText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    fontWeight: "500",
    color: Colors.GREEN.EIGHT,
  },
});
