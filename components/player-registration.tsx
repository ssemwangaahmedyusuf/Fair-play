"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BioDataStep } from "./bio-data";
import { ClubDetailsStep } from "./club-details";
import { DocumentsStep } from "./documents";
import { LicenseStep } from "./license";
import { Progress } from "@radix-ui/react-progress";

const steps = [
  { id: 1, title: "Bio Data", description: "Personal information" },
  { id: 2, title: "Club Details", description: "Sports club information" },
  { id: 3, title: "Documents", description: "Upload required documents" },
  { id: 4, title: "License", description: "Generate your license" },
];

const coreValues = ["Integrity", "Fairness", "Respect", "Discipline"];

export function PlayerRegistration() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    bioData: {},
    clubDetails: {},
    documents: {},
  });

  const progress = (currentStep / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepData = (stepName: string, data: any) => {
    setFormData((prev) => ({
      ...prev,
      [stepName]: data,
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BioDataStep
            onNext={handleNext}
            onDataChange={(data) => handleStepData("bioData", data)}
          />
        );
      case 2:
        return (
          <ClubDetailsStep
            onNext={handleNext}
            onPrevious={handlePrevious}
            onDataChange={(data) => handleStepData("clubDetails", data)}
          />
        );
      case 3:
        return (
          <DocumentsStep
            onNext={handleNext}
            onPrevious={handlePrevious}
            onDataChange={(data) => handleStepData("documents", data)}
          />
        );
      case 4:
        return <LicenseStep formData={formData} onPrevious={handlePrevious} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <a href="/">
          <button className="cursor-pointer font-bold bg-black rounded-2xl p-2 text-white">
            Back to Home
          </button>
        </a>
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-primary">RAPCIO</h1>
              <p className="text-sm text-muted-foreground">
                Sports Registration System
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-2">Register a Player</h2>
          <p className="text-muted-foreground">
            Complete all steps to register your sports license
          </p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.id <= currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id}
                </div>
                <div className="text-center mt-2">
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          <CardContent>{renderStep()}</CardContent>
        </Card>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">Core Values</p>
          <div className="flex justify-center gap-6 text-sm">
            {coreValues.map((value) => (
              <span key={value} className="text-primary font-medium">
                {value}
              </span>
            ))}
          </div>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Rapcio. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
