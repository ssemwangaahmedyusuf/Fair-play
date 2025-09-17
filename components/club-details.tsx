"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight } from "lucide-react"

interface ClubDetailsStepProps {
  onNext: () => void
  onPrevious: () => void
  onDataChange: (data: any) => void
}

export function ClubDetailsStep({ onNext, onPrevious, onDataChange }: ClubDetailsStepProps) {
  const [formData, setFormData] = useState({
    sport: "",
    level: "",
    currentClub: "",
    previousClub: "",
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
          <Label htmlFor="sport">Sport *</Label>
          <Select value={formData.sport} onValueChange={(value) => handleInputChange("sport", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select sport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="football">Football</SelectItem>
              <SelectItem value="basketball">Basketball</SelectItem>
              <SelectItem value="tennis">Tennis</SelectItem>
              <SelectItem value="volleyball">Volleyball</SelectItem>
              <SelectItem value="athletics">Athletics</SelectItem>
              <SelectItem value="swimming">Swimming</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="level">Level *</Label>
          <Select value={formData.level} onValueChange={(value) => handleInputChange("level", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentClub">Current Club *</Label>
          <Input
            id="currentClub"
            placeholder="Enter current club name"
            value={formData.currentClub}
            onChange={(e) => handleInputChange("currentClub", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="previousClub">Previous Club</Label>
          <Input
            id="previousClub"
            placeholder="Enter previous club name (optional)"
            value={formData.previousClub}
            onChange={(e) => handleInputChange("previousClub", e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onPrevious} className="flex items-center gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button type="submit" className="flex items-center gap-2">
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
