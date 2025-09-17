"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, QrCode } from "lucide-react";

interface LicenseStepProps {
  formData: any;
  onPrevious: () => void;
}

export function LicenseStep({ formData, onPrevious }: LicenseStepProps) {
  const [licenseGenerated, setLicenseGenerated] = useState(false);

  const generateLicense = () => {
    setTimeout(() => {
      setLicenseGenerated(true);
    }, 2000);
  };

  const downloadLicense = () => {
    alert("License downloaded successfully!");
  };

  return (
    <div className="space-y-6">
      {}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Registration Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium text-muted-foreground">
                Personal Information
              </p>
              <p>Contact: {formData.bioData?.contact || "Not provided"}</p>
              <p>Gender: {formData.bioData?.gender || "Not provided"}</p>
              <p>
                Nationality: {formData.bioData?.nationality || "Not provided"}
              </p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground">Club Details</p>
              <p>Sport: {formData.clubDetails?.sport || "Not provided"}</p>
              <p>Level: {formData.clubDetails?.level || "Not provided"}</p>
              <p>
                Current Club:{" "}
                {formData.clubDetails?.currentClub || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="text-center">
        <CardContent className="p-8">
          {!licenseGenerated ? (
            <div className="space-y-6">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                <QrCode className="w-12 h-12 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Generate Your License
                </h3>
                <p className="text-muted-foreground mb-6">
                  Click the button below to generate your official sports
                  license
                </p>
                <Button onClick={generateLicense} size="lg" className="px-8">
                  Generate License
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {}
              <div className="w-32 h-32 bg-white border-2 border-primary rounded-lg flex items-center justify-center mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded opacity-20"></div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-green-600 mb-2">
                  ✓ License Generated Successfully!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Your official sports license has been generated. You can now
                  download it.
                </p>

                <div className="space-y-3">
                  <Button
                    onClick={downloadLicense}
                    size="lg"
                    className="px-8 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download License
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    License ID: ARC-{Date.now().toString().slice(-6)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onPrevious}
          className="flex items-center gap-2 bg-transparent"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        {licenseGenerated && (
          <Button variant="outline" onClick={() => window.location.reload()}>
            Register Another Player
          </Button>
        )}
      </div>
    </div>
  );
}
