"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight } from "lucide-react"

interface BioDataStepProps {
  onNext: () => void
  onDataChange: (data: any) => void
}

export function BioDataStep({ onNext, onDataChange }: BioDataStepProps) {
  const [formData, setFormData] = useState({
    linNin: "",
    gender: "",
    contact: "",
    address: "",
    origin: "",
    nationality: "",
  })

  const handleInputChange = (field: string, value: string) => {
    const newData = { ...formData, [field]: value }
    setFormData(newData)
    onDataChange(newData)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="linNin">LIN/NIN *</Label>
          <Input
            id="linNin"
            placeholder="Enter your LIN or NIN"
            value={formData.linNin}
            onChange={(e) => handleInputChange("linNin", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact">Contact *</Label>
          <Input
            id="contact"
            type="tel"
            placeholder="Enter phone number"
            value={formData.contact}
            onChange={(e) => handleInputChange("contact", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Address *</Label>
          <Input
            id="address"
            placeholder="Enter your address"
            value={formData.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="origin">Origin *</Label>
          <Input
            id="origin"
            placeholder="Enter your origin"
            value={formData.origin}
            onChange={(e) => handleInputChange("origin", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="nationality">Nationality *</Label>
          <Input
            id="nationality"
            placeholder="Enter your nationality"
            value={formData.nationality}
            onChange={(e) => handleInputChange("nationality", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex justify-end pt-6">
        <Button type="submit" className="flex items-center gap-2">
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
