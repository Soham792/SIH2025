"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  MapPin,
  AlertTriangle,
  QrCode,
  Calendar,
  Navigation,
  Home,
  Camera,
  Upload,
  User,
  Plane,
  Edit,
  Check,
  ChevronRight,
  ChevronLeft,
} from "lucide-react"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

interface PersonalDetails {
  name: string
  idType: string
  idNumber: string
  photo: string | null
  contactNumber: string
  emergencyContact: string
}

interface TripDetails {
  location: string
  startDate: string
  endDate: string
  hotelName: string
  hotelAddress: string
  travelAgency: string
  ticketFile: File | null
}

export default function TouristDashboard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSetupComplete, setIsSetupComplete] = useState(false)
  const [canModify, setCanModify] = useState(true)
  const [geoFencingEnabled, setGeoFencingEnabled] = useState(false)
  const [realTimeTracking, setRealTimeTracking] = useState(true)

  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>({
    name: "",
    idType: "",
    idNumber: "",
    photo: null,
    contactNumber: "",
    emergencyContact: "",
  })

  const [tripDetails, setTripDetails] = useState<TripDetails>({
    location: "",
    startDate: "",
    endDate: "",
    hotelName: "",
    hotelAddress: "",
    travelAgency: "",
    ticketFile: null,
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const ticketInputRef = useRef<HTMLInputElement>(null)

  const { t } = useTranslation()

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPersonalDetails({ ...personalDetails, photo: e.target?.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTicketUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setTripDetails({ ...tripDetails, ticketFile: file })
    }
  }

  const handlePanicButton = () => {
    alert("🚨 EMERGENCY ALERT SENT! Local authorities and emergency contacts have been notified.")
  }

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSave = () => {
    setIsSetupComplete(true)
    setCanModify(false)
  }

  const handleModify = () => {
    setCanModify(false) // After one modification, lock it permanently
    setCurrentStep(1)
  }

  if (!isSetupComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
        {/* Government Header */}
        <header className="bg-white border-b-4 border-orange-500 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-navy-900 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-navy-900">पर्यटक पंजीकरण</h1>
                  <p className="text-sm text-gray-600">Tourist Registration</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <LanguageSelector
                  currentLanguage={language}
                  onLanguageChange={changeLanguage}
                  className="hidden md:flex"
                />
                <Button variant="outline" onClick={() => (window.location.href = "/")}>
                  <Home className="w-4 h-4 mr-2" />
                  {t("logout")}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex items-center ${currentStep >= 1 ? "text-orange-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? "bg-orange-600 text-white" : "bg-gray-200"}`}
                >
                  1
                </div>
                <span className="ml-2 font-medium">Personal Details</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
              <div className={`flex items-center ${currentStep >= 2 ? "text-orange-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? "bg-orange-600 text-white" : "bg-gray-200"}`}
                >
                  2
                </div>
                <span className="ml-2 font-medium">Trip Details</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
              <div className={`flex items-center ${currentStep >= 3 ? "text-orange-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? "bg-orange-600 text-white" : "bg-gray-200"}`}
                >
                  3
                </div>
                <span className="ml-2 font-medium">Review & Save</span>
              </div>
            </div>
            <Progress value={(currentStep / 3) * 100} className="h-2" />
          </div>

          {/* Step 1: Personal Details */}
          {currentStep === 1 && (
            <Card className="border-2 border-orange-200">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-green-600">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <User className="w-6 h-6 mr-2" />
                  व्यक्तिगत विवरण / Personal Details
                </CardTitle>
                <CardDescription className="!text-white !opacity-90">
                  Enter your personal information and identification details
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-navy-900 font-semibold">
                      Full Name / पूरा नाम *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={personalDetails.name}
                      onChange={(e) => setPersonalDetails({ ...personalDetails, name: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idType" className="text-navy-900 font-semibold">
                      ID Type / पहचान प्रकार *
                    </Label>
                    <Select
                      value={personalDetails.idType}
                      onValueChange={(value) => setPersonalDetails({ ...personalDetails, idType: value })}
                    >
                      <SelectTrigger className="border-2 border-orange-200 focus:border-orange-500">
                        <SelectValue placeholder="Select ID Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aadhaar">Aadhaar Card / आधार कार्ड</SelectItem>
                        <SelectItem value="passport">Passport / पासपोर्ट</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idNumber" className="text-navy-900 font-semibold">
                      {personalDetails.idType === "aadhaar"
                        ? "Aadhaar Number / आधार संख्या"
                        : "Passport Number / पासपोर्ट संख्या"}{" "}
                      *
                    </Label>
                    <Input
                      id="idNumber"
                      placeholder={
                        personalDetails.idType === "aadhaar" ? "Enter 12-digit Aadhaar number" : "Enter passport number"
                      }
                      value={personalDetails.idNumber}
                      onChange={(e) => setPersonalDetails({ ...personalDetails, idNumber: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact" className="text-navy-900 font-semibold">
                      Contact Number / संपर्क नंबर *
                    </Label>
                    <Input
                      id="contact"
                      placeholder="Enter your mobile number"
                      value={personalDetails.contactNumber}
                      onChange={(e) => setPersonalDetails({ ...personalDetails, contactNumber: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency" className="text-navy-900 font-semibold">
                      Emergency Contact / आपातकालीन संपर्क *
                    </Label>
                    <Input
                      id="emergency"
                      placeholder="Enter emergency contact number"
                      value={personalDetails.emergencyContact}
                      onChange={(e) => setPersonalDetails({ ...personalDetails, emergencyContact: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                {/* Photo Upload Section */}
                <div className="space-y-4">
                  <Label className="text-navy-900 font-semibold">Photo / फोटो *</Label>
                  <div className="flex flex-col items-center space-y-4">
                    {personalDetails.photo ? (
                      <div className="relative">
                        <img
                          src={personalDetails.photo || "/placeholder.svg"}
                          alt="Profile"
                          className="w-32 h-32 object-cover rounded-lg border-4 border-orange-200"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="absolute -top-2 -right-2 bg-white"
                          onClick={() => setPersonalDetails({ ...personalDetails, photo: null })}
                        >
                          ✕
                        </Button>
                      </div>
                    ) : (
                      <div className="w-32 h-32 border-4 border-dashed border-orange-300 rounded-lg flex items-center justify-center bg-orange-50">
                        <Camera className="w-8 h-8 text-orange-400" />
                      </div>
                    )}

                    <div className="flex space-x-4">
                      <Button
                        variant="outline"
                        onClick={() => cameraInputRef.current?.click()}
                        className="border-orange-300 text-orange-600 hover:bg-orange-50"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Capture Photo
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        className="border-orange-300 text-orange-600 hover:bg-orange-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Photo
                      </Button>
                    </div>

                    <input
                      ref={cameraInputRef}
                      type="file"
                      accept="image/*"
                      capture="user"
                      onChange={handlePhotoCapture}
                      className="hidden"
                    />
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoCapture}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={nextStep}
                    className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700"
                    disabled={
                      !personalDetails.name ||
                      !personalDetails.idType ||
                      !personalDetails.idNumber ||
                      !personalDetails.contactNumber ||
                      !personalDetails.emergencyContact ||
                      !personalDetails.photo
                    }
                  >
                    Next Step
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Trip Details */}
          {currentStep === 2 && (
            <Card className="border-2 border-orange-200">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-green-600">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <Calendar className="w-6 h-6 mr-2" />
                  यात्रा विवरण / Trip Details
                </CardTitle>
                <CardDescription className="!text-white !opacity-90">
                  Enter your travel information and accommodation details
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-navy-900 font-semibold">
                      Trip Location / यात्रा स्थान *
                    </Label>
                    <Input
                      id="location"
                      placeholder="Enter destination city/state"
                      value={tripDetails.location}
                      onChange={(e) => setTripDetails({ ...tripDetails, location: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hotelName" className="text-navy-900 font-semibold">
                      Hotel Name / होटल का नाम *
                    </Label>
                    <Input
                      id="hotelName"
                      placeholder="Enter hotel/accommodation name"
                      value={tripDetails.hotelName}
                      onChange={(e) => setTripDetails({ ...tripDetails, hotelName: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startDate" className="text-navy-900 font-semibold">
                      Start Date / प्रारंभ तिथि *
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={tripDetails.startDate}
                      onChange={(e) => setTripDetails({ ...tripDetails, startDate: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate" className="text-navy-900 font-semibold">
                      End Date / समाप्ति तिथि *
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={tripDetails.endDate}
                      onChange={(e) => setTripDetails({ ...tripDetails, endDate: e.target.value })}
                      className="border-2 border-orange-200 focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hotelAddress" className="text-navy-900 font-semibold">
                    Hotel Address / होटल का पता *
                  </Label>
                  <Input
                    id="hotelAddress"
                    placeholder="Enter complete hotel address"
                    value={tripDetails.hotelAddress}
                    onChange={(e) => setTripDetails({ ...tripDetails, hotelAddress: e.target.value })}
                    className="border-2 border-orange-200 focus:border-orange-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelAgency" className="text-navy-900 font-semibold">
                    Travel Agency Name / ट्रैवल एजेंसी का नाम (Optional)
                  </Label>
                  <Input
                    id="travelAgency"
                    placeholder="Enter travel agency name (if applicable)"
                    value={tripDetails.travelAgency}
                    onChange={(e) => setTripDetails({ ...tripDetails, travelAgency: e.target.value })}
                    className="border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>

                {/* Ticket Upload Section */}
                <div className="space-y-4">
                  <Label className="text-navy-900 font-semibold">Bus/Flight Ticket / बस/फ्लाइट टिकट (Optional)</Label>
                  <div className="flex flex-col items-center space-y-4">
                    {tripDetails.ticketFile ? (
                      <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border-2 border-green-200 w-full">
                        <Plane className="w-8 h-8 text-green-600" />
                        <div className="flex-1">
                          <p className="font-medium text-green-800">{tripDetails.ticketFile.name}</p>
                          <p className="text-sm text-green-600">File uploaded successfully</p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setTripDetails({ ...tripDetails, ticketFile: null })}
                        >
                          Remove
                        </Button>
                      </div>
                    ) : (
                      <div className="w-full border-4 border-dashed border-orange-300 rounded-lg p-8 text-center bg-orange-50">
                        <Upload className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Upload your bus or flight ticket (PDF or Image)</p>
                        <Button
                          variant="outline"
                          onClick={() => ticketInputRef.current?.click()}
                          className="border-orange-300 text-orange-600 hover:bg-orange-50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Choose File
                        </Button>
                      </div>
                    )}

                    <input
                      ref={ticketInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleTicketUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={prevStep} className="border-gray-300 bg-transparent">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <Button
                    onClick={nextStep}
                    className="bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700"
                    disabled={
                      !tripDetails.location ||
                      !tripDetails.startDate ||
                      !tripDetails.endDate ||
                      !tripDetails.hotelName ||
                      !tripDetails.hotelAddress
                    }
                  >
                    Next Step
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Review and Save */}
          {currentStep === 3 && (
            <Card className="border-2 border-orange-200">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-green-600">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <Check className="w-6 h-6 mr-2" />
                  समीक्षा और सेव / Review & Save
                </CardTitle>
                <CardDescription className="!text-white !opacity-90">
                  Review all your details before saving. You can modify once after saving.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Personal Details Review */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-navy-900 border-b-2 border-orange-200 pb-2">
                    Personal Details / व्यक्तिगत विवरण
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-4">
                      {personalDetails.photo && (
                        <img
                          src={personalDetails.photo || "/placeholder.svg"}
                          alt="Profile"
                          className="w-16 h-16 object-cover rounded-lg border-2 border-orange-200"
                        />
                      )}
                      <div>
                        <p className="font-medium">{personalDetails.name}</p>
                        <p className="text-sm text-gray-600">
                          {personalDetails.idType === "aadhaar" ? "Aadhaar" : "Passport"}: {personalDetails.idNumber}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Contact Numbers</p>
                      <p className="font-medium">{personalDetails.contactNumber}</p>
                      <p className="text-sm text-red-600">Emergency: {personalDetails.emergencyContact}</p>
                    </div>
                  </div>
                </div>

                {/* Trip Details Review */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-navy-900 border-b-2 border-orange-200 pb-2">
                    Trip Details / यात्रा विवरण
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Destination</p>
                      <p className="font-medium">{tripDetails.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-medium">
                        {tripDetails.startDate} to {tripDetails.endDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Hotel</p>
                      <p className="font-medium">{tripDetails.hotelName}</p>
                      <p className="text-sm text-gray-500">{tripDetails.hotelAddress}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Travel Agency</p>
                      <p className="font-medium">{tripDetails.travelAgency || "Not specified"}</p>
                      {tripDetails.ticketFile && <p className="text-sm text-green-600">✓ Ticket uploaded</p>}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={prevStep} className="border-gray-300 bg-transparent">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <div className="space-x-4">
                    {canModify && (
                      <Button
                        variant="outline"
                        onClick={handleModify}
                        className="border-orange-300 text-orange-600 hover:bg-orange-50 bg-transparent"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Modify Details
                      </Button>
                    )}
                    <Button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Save & Generate ID
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
      {/* Government Header */}
      <header className="bg-white border-b-4 border-orange-500 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-navy-900 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-navy-900">पर्यटक डैशबोर्ड</h1>
                <p className="text-sm text-gray-600">Tourist Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector className="hidden md:flex" />
              <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Active
              </Badge>
              <Button variant="outline" onClick={() => (window.location.href = "/")}>
                <Home className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Digital ID Card */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-500 to-blue-600">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <QrCode className="w-6 h-6 mr-2" />
                  Digital Tourist ID / डिजिटल पर्यटक पहचान
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center space-x-6">
                  {personalDetails.photo && (
                    <img
                      src={personalDetails.photo || "/placeholder.svg"}
                      alt="Tourist"
                      className="w-24 h-24 object-cover rounded-lg border-4 border-green-200"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-navy-900">{personalDetails.name}</h3>
                    <p className="text-gray-600">Tourist ID: TIN-2024-BLK-789456</p>
                    <p className="text-sm text-gray-500">
                      {personalDetails.idType === "aadhaar" ? "Aadhaar" : "Passport"}: {personalDetails.idNumber}
                    </p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-2">
                        <Progress value={92} className="w-20" />
                        <Badge className="bg-green-100 text-green-800">92% Safe</Badge>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        <Shield className="w-3 h-3 mr-1" />
                        Blockchain Verified
                      </Badge>
                    </div>
                  </div>
                  <div className="w-20 h-20 bg-green-600 rounded-lg flex items-center justify-center">
                    <QrCode className="w-12 h-12 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Safety Controls */}
          <div className="lg:col-span-1 flex flex-col space-y-4">
            {/* Panic Button */}
            <Card className="border-2 border-red-200">
              <CardHeader className="bg-gradient-to-r from-red-500 to-pink-500 p-4">
                <CardTitle className="flex items-center justify-center !text-white font-semibold text-center">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  PANIC BUTTON
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <Button
                  onClick={handlePanicButton}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-base"
                  size="lg"
                >
                  <AlertTriangle className="w-5 h-5 mr-2" />🚨 EMERGENCY
                </Button>
                <p className="text-xs text-gray-600 text-center mt-2">
                  Instantly alerts authorities and emergency contacts
                </p>
              </CardContent>
            </Card>

            {/* Geo-fencing Toggle */}
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <MapPin className="w-5 h-5 mr-2" />
                  Geo-fencing
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="geo-fencing" className="text-navy-900 font-medium text-sm">
                    Safe Zone Alerts
                  </Label>
                  <Switch id="geo-fencing" checked={geoFencingEnabled} onCheckedChange={setGeoFencingEnabled} />
                </div>
                {geoFencingEnabled && (
                  <Alert className="border-blue-200 bg-blue-50 p-3">
                    <MapPin className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      You'll be notified if you move outside designated safe zones
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Real-time Tracking */}
            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 p-4">
                <CardTitle className="flex items-center !text-white font-semibold">
                  <Navigation className="w-5 h-5 mr-2" />
                  Real-time Location
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="tracking" className="text-navy-900 font-medium text-sm">
                    Location Sharing
                  </Label>
                  <Switch id="tracking" checked={realTimeTracking} onCheckedChange={setRealTimeTracking} />
                </div>
                {realTimeTracking && (
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <Navigation className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    <p className="text-sm font-medium text-green-800">Location Sharing Active</p>
                    <p className="text-xs text-green-600">Last updated: Just now</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Trip Information */}
        <Card className="mt-6 border-2 border-orange-200">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-green-600">
            <CardTitle className="flex items-center !text-white font-semibold">
              <Calendar className="w-6 h-6 mr-2" />
              Current Trip Information / वर्तमान यात्रा जानकारी
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-navy-900 mb-2">Destination</h4>
                <p className="text-gray-700">{tripDetails.location}</p>
                <p className="text-sm text-gray-500">
                  {tripDetails.startDate} to {tripDetails.endDate}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-navy-900 mb-2">Accommodation</h4>
                <p className="text-gray-700">{tripDetails.hotelName}</p>
                <p className="text-sm text-gray-500">{tripDetails.hotelAddress}</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy-900 mb-2">Emergency Contact</h4>
                <p className="text-gray-700">{personalDetails.emergencyContact}</p>
                <p className="text-sm text-gray-500">Primary: {personalDetails.contactNumber}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
