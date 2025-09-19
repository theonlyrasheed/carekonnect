import * as Sharing from "expo-sharing";
import React, { useState } from "react";
import RNHTMLtoPDF from "react-native-html-to-pdf";
import useToast from "@/hooks/useToast";

import { Colors } from "@/constants/Colors";
import { LOGO_BASE64 } from "@/constants/logo-base-64";
import { formatCurrency } from "@/utils/currency";
import { formatDate, formatTime } from "@/utils/date";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Button from "@/components/global/Button";

interface LabTestReceiptPDFProps {
  appointment: any;
}

export default function LabTestReceiptPDF({
  appointment,
}: LabTestReceiptPDFProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { showErrorToast } = useToast();

  const appointmentData = appointment?.appointment || appointment;
  const patient = appointmentData?.user || appointment?.user;
  const labDetails = appointmentData?.laboratoryDetails;
  const labTest = appointmentData?.laboratoryTest;

  const labName = labDetails?.name || "Laboratory";
  const labAddress = labDetails?.address || "Address not available";
  const patientName =
    `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim() ||
    "Patient Name";
  const testName = labTest?.name || appointment?.name || "Lab Test";
  const testDescription = labTest?.description || "";
  const testInstructions = labTest?.instruction || "";

  const appointmentDateValue =
    appointmentData?.appointmentAt ||
    appointmentData?.appointmentDate ||
    appointmentData?.date;
  let appointmentDate = "N/A";
  let appointmentTime = "N/A";

  try {
    if (appointmentDateValue) {
      appointmentDate = formatDate(appointmentDateValue);
      appointmentTime = formatTime(appointmentDateValue);
    }
  } catch (error) {
    console.error("Error formatting date:", error);
  }

  const amount = appointmentData?.price || appointmentData?.fee || 0;
  const status = appointmentData?.status || "Unknown";
  const testNumber = appointmentData?.testNumber || "";
  const sampleType = appointmentData?.sampleType || "";
  const testMode =
    appointmentData?.mode === "home" ? "Home Collection" : "Lab Visit";

  const generateHTML = (): string => {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Lab Test Receipt</title>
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
              <h1>Lab Test Receipt</h1>
              <div class="subtitle">Laboratory Test Booking Confirmation</div>
            </div>

            <div class="content">
              <div class="section">
                <div class="section-title">Lab Test Details</div>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Test Number</div>
                    <div class="info-value">#${testNumber || appointment?.id || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Test Name</div>
                    <div class="info-value">${testName}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Test Date</div>
                    <div class="info-value">${appointmentDate}</div>
                  </div>  
                  <div class="info-item">
                    <div class="info-label">Time</div>
                    <div class="info-value">${appointmentTime}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Test Mode</div>
                    <div class="info-value">${testMode}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Status</div>
                    <div class="info-value">
                      <span class="status-badge status-${status?.toLowerCase() || "unknown"}">
                        ${status}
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
                    <div class="info-label">Sample Type</div>
                    <div class="info-value">${sampleType || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Test Description</div>
                    <div class="info-value">${testDescription || "N/A"}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Instructions</div>
                    <div class="info-value">${testInstructions || "N/A"}</div>
                  </div>
                </div>
              </div>

              <div class="section">
                <div class="section-title">Laboratory Information</div>
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Laboratory Name</div>
                    <div class="info-value">${labName}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Laboratory Address</div>
                    <div class="info-value">${labAddress}</div>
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
                Thank you for choosing CareKonnect. This receipt serves as proof of your lab test booking.<br>
                Please arrive on time for your test and follow any preparation instructions provided.<br>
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

      const appointmentId = appointmentData?.id || appointment?.id || "unknown";
      const options: RNHTMLtoPDF.Options = {
        html,
        fileName: `Lab_Test_Receipt_${appointmentId.slice(0, 3)}`,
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
            dialogTitle: "Open Lab Test Receipt PDF",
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
      {appointment && appointmentData?.status?.toLowerCase() !== "pending" && (
        <TouchableOpacity onPress={generatePDF} disabled={isGenerating}>
          {isGenerating ? (
            <View style={styles.saveButton}>
              <ActivityIndicator size='small' color={Colors.GREEN.EIGHT} />
            </View>
          ) : (
            <Button text='Download Test Receipt' onPress={generatePDF} />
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
