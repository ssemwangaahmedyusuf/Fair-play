"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Upload, FileText, Check } from "lucide-react";
import { Input } from "./ui/input";

interface DocumentsStepProps {
  onNext: () => void;
  onPrevious: () => void;
  onDataChange: (data: any) => void;
}

interface DocumentUpload {
  name: string;
  file: File | null;
  uploaded: boolean;
}

export function DocumentsStep({
  onNext,
  onPrevious,
  onDataChange,
}: DocumentsStepProps) {
  const [documents, setDocuments] = useState<DocumentUpload[]>([
    { name: "National ID", file: null, uploaded: false },
    { name: "Pass Photo", file: null, uploaded: false },
    { name: "Registration Form", file: null, uploaded: false },
    { name: "Birth Certificate", file: null, uploaded: false },
  ]);

  const handleFileUpload = (index: number, file: File) => {
    const newDocuments = [...documents];
    newDocuments[index] = { ...newDocuments[index], file, uploaded: true };
    setDocuments(newDocuments);
    onDataChange({ documents: newDocuments });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const allRequiredUploaded = documents
    .slice(0, 3)
    .every((doc) => doc.uploaded); 

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {documents.map((document, index) => (
          <Card
            key={document.name}
            className="border-2 border-dashed border-border hover:border-primary/50 transition-colors"
          >
            <CardContent className="p-6">
              <div className="text-center">
                <div className="mb-4">
                  {document.uploaded ? (
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                      <FileText className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                </div>

                <Label className="text-sm font-medium">
                  {document.name} {index < 3 && "*"}
                </Label>

                {document.uploaded ? (
                  <div className="mt-2">
                    <p className="text-sm text-green-600">✓ Uploaded</p>
                    <p className="text-xs text-muted-foreground">
                      {document.file?.name}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <Input
                      type="file"
                      id={`file-${index}`}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(index, file);
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Upload
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-sm text-muted-foreground">
        <p>* Required documents</p>
        <p>Accepted formats: PDF, JPG, PNG (Max 5MB each)</p>
      </div>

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
        <Button
          type="submit"
          disabled={!allRequiredUploaded}
          className="flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
