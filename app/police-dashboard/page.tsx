"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Shield,
  MapPin,
  Users,
  FileText,
  Search,
  AlertTriangle,
  Eye,
  Clock,
  Phone,
  Navigation,
  Home,
  Activity,
  TrendingUp,
  Locate,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

export default function PoliceDashboard() {
  const [selectedTourist, setSelectedTourist] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTouristDetails, setSelectedTouristDetails] = useState<any>(null)
  const [trackingTourist, setTrackingTourist] = useState<any>(null)
  const [heatmapZoom, setHeatmapZoom] = useState("country") // country, state, city
  const [selectedState, setSelectedState] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [efirData, setEfirData] = useState({
    incidentType: "",
    location: "",
    description: "",
    touristId: "",
    severity: "",
  })
  const { t } = useTranslation()

  // Mock tourist data with complete details
  const tourists = [
    {
      id: "TIN-2024-BLK-789456",
      name: "John Smith",
      nationality: "USA",
      location: "Red Fort, Delhi",
      status: "Active",
      safetyScore: 85,
      lastUpdate: "2 mins ago",
      phone: "+1-555-0123",
      email: "john.smith@email.com",
      passport: "US123456789",
      emergencyContact: "+1-555-0124",
      checkInDate: "2024-01-15",
      hotel: "Hotel Taj Palace",
      itinerary: ["Red Fort", "India Gate", "Lotus Temple"],
      currentLat: 28.6562,
      currentLng: 77.241,
    },
    {
      id: "TIN-2024-BLK-789457",
      name: "Emma Johnson",
      nationality: "UK",
      location: "India Gate, Delhi",
      status: "Alert",
      safetyScore: 65,
      lastUpdate: "5 mins ago",
      phone: "+44-20-7946-0958",
      email: "emma.johnson@email.com",
      passport: "UK987654321",
      emergencyContact: "+44-20-7946-0959",
      checkInDate: "2024-01-14",
      hotel: "The Imperial Hotel",
      itinerary: ["India Gate", "Qutub Minar", "Humayun's Tomb"],
      currentLat: 28.6129,
      currentLng: 77.2295,
    },
    {
      id: "TIN-2024-BLK-789458",
      name: "Hans Mueller",
      nationality: "Germany",
      location: "Lotus Temple, Delhi",
      status: "Active",
      safetyScore: 92,
      lastUpdate: "1 min ago",
      phone: "+49-30-12345678",
      email: "hans.mueller@email.com",
      passport: "DE456789123",
      emergencyContact: "+49-30-12345679",
      checkInDate: "2024-01-16",
      hotel: "The Leela Palace",
      itinerary: ["Lotus Temple", "Akshardham", "Red Fort"],
      currentLat: 28.5535,
      currentLng: 77.2588,
    },
  ]

  // Mock heatmap data
  const heatmapData = {
    country: {
      name: "India",
      zones: [
        { name: "Delhi", type: "red", tourists: 1247, alerts: 23 },
        { name: "Mumbai", type: "yellow", tourists: 892, alerts: 12 },
        { name: "Goa", type: "green", tourists: 456, alerts: 3 },
        { name: "Rajasthan", type: "yellow", tourists: 678, alerts: 8 },
        { name: "Kerala", type: "green", tourists: 334, alerts: 2 },
      ],
    },
    state: {
      Delhi: {
        zones: [
          { name: "Central Delhi", type: "red", tourists: 456, alerts: 12 },
          { name: "South Delhi", type: "yellow", tourists: 234, alerts: 5 },
          { name: "North Delhi", type: "yellow", tourists: 289, alerts: 4 },
          { name: "East Delhi", type: "green", tourists: 156, alerts: 1 },
          { name: "West Delhi", type: "green", tourists: 112, alerts: 1 },
        ],
      },
    },
    city: {
      "Central Delhi": {
        zones: [
          { name: "Red Fort Area", type: "red", tourists: 156, alerts: 5 },
          { name: "Chandni Chowk", type: "red", tourists: 134, alerts: 4 },
          { name: "India Gate", type: "yellow", tourists: 89, alerts: 2 },
          { name: "Connaught Place", type: "yellow", tourists: 77, alerts: 1 },
        ],
      },
    },
  }

  const generateEFIR = () => {
    alert("E-FIR draft generated successfully! Document ID: EFIR-2024-DEL-001234")
  }

  const filteredTourists = tourists.filter(
    (tourist) =>
      tourist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tourist.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tourist.nationality.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleViewTourist = (tourist: any) => {
    setSelectedTouristDetails(tourist)
  }

  const handleContactTourist = (tourist: any) => {
    alert(`Contacting ${tourist.name}\nPhone: ${tourist.phone}\nEmergency Contact: ${tourist.emergencyContact}`)
  }

  const handleTrackTourist = (tourist: any) => {
    setTrackingTourist(tourist)
  }

  const getZoneColor = (type: string) => {
    switch (type) {
      case "green":
        return "bg-green-500"
      case "yellow":
        return "bg-yellow-500"
      case "red":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getZoneDescription = (type: string) => {
    switch (type) {
      case "green":
        return "Safe zones with normal activity"
      case "yellow":
        return "Moderate crowd, keep monitoring"
      case "red":
        return "High tourist density, SOS alerts, or unusual activity"
      default:
        return "Unknown status"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-50">
      {/* Government Header */}
      <header className="bg-white border-b-4 border-blue-600 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-navy-900 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-navy-900">{t("policeControlRoomHindi")}</h1>
                <p className="text-sm text-gray-600">{t("policeControlRoom")}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector className="hidden md:flex" />
              <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-300">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                On Duty
              </Badge>
              <Button variant="outline" onClick={() => (window.location.href = "/")}>
                <Home className="w-4 h-4 mr-2" />
                {t("logout")}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-blue-200">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Activity className="w-4 h-4 mr-2" />
              {t("overview")}
            </TabsTrigger>
            <TabsTrigger value="tourists" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              {t("touristManagement")}
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              {t("heatmapAnalysis")}
            </TabsTrigger>
            <TabsTrigger value="efir" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <FileText className="w-4 h-4 mr-2" />
              {t("efirSystem")}
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-2 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Tourists</p>
                      <p className="text-3xl font-bold text-green-600">1,247</p>
                    </div>
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Alerts Today</p>
                      <p className="text-3xl font-bold text-yellow-600">23</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Emergency Calls</p>
                      <p className="text-3xl font-bold text-red-600">3</p>
                    </div>
                    <Phone className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">E-FIRs Filed</p>
                      <p className="text-3xl font-bold text-blue-600">8</p>
                    </div>
                    <FileText className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-orange-200">
              <div className="px-6 py-4 bg-orange-600 text-white">
                <div className="flex items-center text-white">
                  <AlertTriangle className="w-6 h-6 mr-2 text-white" />
                  <h3 className="text-lg font-semibold text-white">Recent Alerts / हाल की चेतावनियां</h3>
                </div>
              </div>
              <CardContent className="p-6 space-y-3">
                <Alert className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    <strong>HIGH PRIORITY:</strong> Tourist Emma Johnson (TIN-789457) - Panic button activated at
                    Chandni Chowk. Response team dispatched.
                  </AlertDescription>
                </Alert>

                <Alert className="border-yellow-200 bg-yellow-50">
                  <Eye className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    <strong>MEDIUM:</strong> Unusual movement pattern detected for John Smith (TIN-789456) near Red Fort
                    area.
                  </AlertDescription>
                </Alert>

                <Alert className="border-blue-200 bg-blue-50">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-800">
                    <strong>INFO:</strong> 15 new tourist registrations completed in the last hour.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tourist Management Tab */}
          <TabsContent value="tourists" className="space-y-6">
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <CardTitle className="flex items-center">
                  <Users className="w-6 h-6 mr-2" />
                  {t("touristDatabase")} / {t("touristDatabaseHindi")}
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Monitor and manage registered tourists and their digital IDs
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <Label htmlFor="search" className="text-navy-900 font-semibold">
                      {t("search")} Tourists
                    </Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="search"
                        placeholder="Search by name, ID, or nationality..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-2 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-md border-2 border-blue-200">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-blue-50">
                        <TableHead className="font-semibold text-navy-900">Tourist ID</TableHead>
                        <TableHead className="font-semibold text-navy-900">Name</TableHead>
                        <TableHead className="font-semibold text-navy-900">Nationality</TableHead>
                        <TableHead className="font-semibold text-navy-900">Current Location</TableHead>
                        <TableHead className="font-semibold text-navy-900">Status</TableHead>
                        <TableHead className="font-semibold text-navy-900">Safety Score</TableHead>
                        <TableHead className="font-semibold text-navy-900">Last Update</TableHead>
                        <TableHead className="font-semibold text-navy-900">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTourists.map((tourist) => (
                        <TableRow key={tourist.id} className="hover:bg-blue-50">
                          <TableCell className="font-mono text-sm">{tourist.id}</TableCell>
                          <TableCell className="font-semibold">{tourist.name}</TableCell>
                          <TableCell>{tourist.nationality}</TableCell>
                          <TableCell>{tourist.location}</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                tourist.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {tourist.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                tourist.safetyScore >= 80
                                  ? "bg-green-100 text-green-800"
                                  : tourist.safetyScore >= 60
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                              }
                            >
                              {tourist.safetyScore}%
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-gray-600">{tourist.lastUpdate}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-blue-600 border-blue-300 bg-transparent"
                                    onClick={() => handleViewTourist(tourist)}
                                  >
                                    <Eye className="w-3 h-3 mr-1" />
                                    View
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Tourist Details - {tourist.name}</DialogTitle>
                                    <DialogDescription>Complete registration information</DialogDescription>
                                  </DialogHeader>
                                  <div className="grid grid-cols-2 gap-4 py-4">
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Tourist ID:</Label>
                                      <p className="font-mono text-sm">{tourist.id}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Name:</Label>
                                      <p>{tourist.name}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Nationality:</Label>
                                      <p>{tourist.nationality}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Passport:</Label>
                                      <p className="font-mono">{tourist.passport}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Phone:</Label>
                                      <p>{tourist.phone}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Email:</Label>
                                      <p>{tourist.email}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Emergency Contact:</Label>
                                      <p>{tourist.emergencyContact}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Check-in Date:</Label>
                                      <p>{tourist.checkInDate}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Hotel:</Label>
                                      <p>{tourist.hotel}</p>
                                    </div>
                                    <div className="space-y-2">
                                      <Label className="font-semibold">Current Location:</Label>
                                      <p>{tourist.location}</p>
                                    </div>
                                    <div className="col-span-2 space-y-2">
                                      <Label className="font-semibold">Planned Itinerary:</Label>
                                      <p>{tourist.itinerary.join(", ")}</p>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>

                              <Button
                                size="sm"
                                variant="outline"
                                className="text-green-600 border-green-300 bg-transparent"
                                onClick={() => handleContactTourist(tourist)}
                              >
                                <Phone className="w-3 h-3 mr-1" />
                                Contact
                              </Button>

                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-purple-600 border-purple-300 bg-transparent"
                                    onClick={() => handleTrackTourist(tourist)}
                                  >
                                    <Locate className="w-3 h-3 mr-1" />
                                    Live Track
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-3xl">
                                  <DialogHeader>
                                    <DialogTitle>Live Tracking - {tourist.name}</DialogTitle>
                                    <DialogDescription>Real-time location monitoring</DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-purple-300">
                                      <div className="text-center">
                                        <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                                        <p className="text-lg font-semibold text-gray-700">Live Location Map</p>
                                        <p className="text-sm text-gray-500">Current: {tourist.location}</p>
                                        <p className="text-xs text-gray-400 mt-2">
                                          Coordinates: {tourist.currentLat}, {tourist.currentLng}
                                        </p>
                                        <div className="mt-3 flex justify-center space-x-4">
                                          <div className="flex items-center">
                                            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                                            <span className="text-sm">Current Location</span>
                                          </div>
                                          <div className="flex items-center">
                                            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                                            <span className="text-sm">Safe Zone</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                      <Card>
                                        <CardContent className="p-3 text-center">
                                          <Clock className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                                          <p className="text-sm font-semibold">Last Update</p>
                                          <p className="text-xs text-gray-600">{tourist.lastUpdate}</p>
                                        </CardContent>
                                      </Card>
                                      <Card>
                                        <CardContent className="p-3 text-center">
                                          <Activity className="w-6 h-6 text-green-600 mx-auto mb-1" />
                                          <p className="text-sm font-semibold">Safety Score</p>
                                          <p className="text-xs text-gray-600">{tourist.safetyScore}%</p>
                                        </CardContent>
                                      </Card>
                                      <Card>
                                        <CardContent className="p-3 text-center">
                                          <Navigation className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                                          <p className="text-sm font-semibold">Movement</p>
                                          <p className="text-xs text-gray-600">Normal</p>
                                        </CardContent>
                                      </Card>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Heatmap Analysis Tab */}
          <TabsContent value="heatmap" className="space-y-6">
            <Card className="border-2 border-purple-200">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2" />
                  {t("touristDensityHeatmap")} / {t("touristDensityHeatmapHindi")}
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Interactive India map with zoom functionality - Green (Safe), Yellow (Monitor), Red (High Priority)
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setHeatmapZoom("country")
                        setSelectedState("")
                        setSelectedCity("")
                      }}
                      className={heatmapZoom === "country" ? "bg-purple-100" : ""}
                    >
                      <ZoomOut className="w-4 h-4 mr-2" />
                      India View
                    </Button>
                    {selectedState && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setHeatmapZoom("state")
                          setSelectedCity("")
                        }}
                        className={heatmapZoom === "state" ? "bg-purple-100" : ""}
                      >
                        <ZoomIn className="w-4 h-4 mr-2" />
                        {selectedState} State
                      </Button>
                    )}
                    {selectedCity && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setHeatmapZoom("city")}
                        className={heatmapZoom === "city" ? "bg-purple-100" : ""}
                      >
                        <ZoomIn className="w-4 h-4 mr-2" />
                        {selectedCity} City
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                      <span>Safe Zones</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                      <span>Monitor</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                      <span>High Priority</span>
                    </div>
                  </div>
                </div>

                <div className="w-full h-[500px] bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg border-2 border-purple-300 relative overflow-hidden">
                  {/* Map Header */}
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-700">
                      {heatmapZoom === "country" && "India - National Heatmap"}
                      {heatmapZoom === "state" && `${selectedState} - State Level`}
                      {heatmapZoom === "city" && `${selectedCity} - City Level`}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {heatmapZoom === "country" && "Click on states to zoom in"}
                      {heatmapZoom === "state" && "Click on cities to zoom further"}
                      {heatmapZoom === "city" && "Detailed area view"}
                    </p>
                  </div>

                  {/* Zoom Controls */}
                  <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/90 backdrop-blur-sm"
                      onClick={() => {
                        if (heatmapZoom === "city") setHeatmapZoom("state")
                        else if (heatmapZoom === "state") setHeatmapZoom("country")
                      }}
                    >
                      <ZoomOut className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/90 backdrop-blur-sm"
                      onClick={() => {
                        if (heatmapZoom === "country" && !selectedState) {
                          setSelectedState("Delhi")
                          setHeatmapZoom("state")
                        } else if (heatmapZoom === "state" && !selectedCity) {
                          setSelectedCity("Central Delhi")
                          setHeatmapZoom("city")
                        }
                      }}
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Country Level - India Map */}
                  {heatmapZoom === "country" && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* India Map Outline */}
                      <div className="relative w-80 h-96">
                        {/* Simplified India map shape */}
                        <svg viewBox="0 0 300 400" className="w-full h-full">
                          {/* India outline */}
                          <path
                            d="M150 50 L200 80 L250 120 L280 180 L270 240 L250 280 L200 320 L150 350 L100 320 L50 280 L30 240 L20 180 L50 120 L100 80 Z"
                            fill="#e5e7eb"
                            stroke="#6b7280"
                            strokeWidth="2"
                            className="hover:fill-gray-300 transition-colors"
                          />

                          {/* State regions with color coding */}
                          {heatmapData.country.zones.map((zone, index) => {
                            const positions = [
                              { x: 150, y: 120 }, // Delhi - Red
                              { x: 80, y: 200 }, // Mumbai - Yellow
                              { x: 70, y: 280 }, // Goa - Green
                              { x: 120, y: 180 }, // Rajasthan - Yellow
                              { x: 130, y: 300 }, // Kerala - Green
                            ]
                            return (
                              <g key={zone.name}>
                                <circle
                                  cx={positions[index]?.x || 150}
                                  cy={positions[index]?.y || 150}
                                  r="25"
                                  fill={
                                    zone.type === "red" ? "#ef4444" : zone.type === "yellow" ? "#eab308" : "#22c55e"
                                  }
                                  fillOpacity="0.7"
                                  stroke="white"
                                  strokeWidth="2"
                                  className="cursor-pointer hover:fillOpacity-0.9 transition-all"
                                  onClick={() => {
                                    if (zone.name === "Delhi") {
                                      setSelectedState("Delhi")
                                      setHeatmapZoom("state")
                                    }
                                  }}
                                />
                                <text
                                  x={positions[index]?.x || 150}
                                  y={positions[index]?.y + 5 || 155}
                                  textAnchor="middle"
                                  className="text-xs font-semibold fill-white pointer-events-none"
                                >
                                  {zone.name}
                                </text>
                                <text
                                  x={positions[index]?.x || 150}
                                  y={positions[index]?.y + 15 || 165}
                                  textAnchor="middle"
                                  className="text-xs fill-white pointer-events-none"
                                >
                                  {zone.tourists}
                                </text>
                              </g>
                            )
                          })}
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* State Level - Delhi */}
                  {heatmapZoom === "state" && selectedState === "Delhi" && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="relative w-80 h-80">
                        <svg viewBox="0 0 300 300" className="w-full h-full">
                          {/* Delhi outline */}
                          <rect
                            x="50"
                            y="50"
                            width="200"
                            height="200"
                            fill="#e5e7eb"
                            stroke="#6b7280"
                            strokeWidth="2"
                            rx="10"
                          />

                          {/* Delhi districts */}
                          {heatmapData.state.Delhi.zones.map((zone, index) => {
                            const positions = [
                              { x: 150, y: 120 }, // Central Delhi - Red
                              { x: 150, y: 180 }, // South Delhi - Yellow
                              { x: 150, y: 80 }, // North Delhi - Yellow
                              { x: 200, y: 150 }, // East Delhi - Green
                              { x: 100, y: 150 }, // West Delhi - Green
                            ]
                            return (
                              <g key={zone.name}>
                                <rect
                                  x={(positions[index]?.x || 150) - 30}
                                  y={(positions[index]?.y || 150) - 20}
                                  width="60"
                                  height="40"
                                  fill={
                                    zone.type === "red" ? "#ef4444" : zone.type === "yellow" ? "#eab308" : "#22c55e"
                                  }
                                  fillOpacity="0.7"
                                  stroke="white"
                                  strokeWidth="2"
                                  rx="5"
                                  className="cursor-pointer hover:fillOpacity-0.9 transition-all"
                                  onClick={() => {
                                    if (zone.name === "Central Delhi") {
                                      setSelectedCity("Central Delhi")
                                      setHeatmapZoom("city")
                                    }
                                  }}
                                />
                                <text
                                  x={positions[index]?.x || 150}
                                  y={positions[index]?.y || 150}
                                  textAnchor="middle"
                                  className="text-xs font-semibold fill-white pointer-events-none"
                                >
                                  {zone.name.split(" ")[0]}
                                </text>
                                <text
                                  x={positions[index]?.x || 150}
                                  y={(positions[index]?.y || 150) + 10}
                                  textAnchor="middle"
                                  className="text-xs fill-white pointer-events-none"
                                >
                                  {zone.tourists}
                                </text>
                              </g>
                            )
                          })}
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* City Level - Central Delhi */}
                  {heatmapZoom === "city" && selectedCity === "Central Delhi" && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="relative w-80 h-80">
                        <svg viewBox="0 0 300 300" className="w-full h-full">
                          {/* Central Delhi outline */}
                          <rect
                            x="30"
                            y="30"
                            width="240"
                            height="240"
                            fill="#e5e7eb"
                            stroke="#6b7280"
                            strokeWidth="2"
                            rx="10"
                          />

                          {/* Tourist areas */}
                          {heatmapData.city["Central Delhi"].zones.map((zone, index) => {
                            const positions = [
                              { x: 100, y: 100 }, // Red Fort - Red
                              { x: 200, y: 100 }, // Chandni Chowk - Red
                              { x: 100, y: 200 }, // India Gate - Yellow
                              { x: 200, y: 200 }, // Connaught Place - Yellow
                            ]
                            return (
                              <g key={zone.name}>
                                <circle
                                  cx={positions[index]?.x || 150}
                                  cy={positions[index]?.y || 150}
                                  r="35"
                                  fill={
                                    zone.type === "red" ? "#ef4444" : zone.type === "yellow" ? "#eab308" : "#22c55e"
                                  }
                                  fillOpacity="0.7"
                                  stroke="white"
                                  strokeWidth="3"
                                  className="hover:fillOpacity-0.9 transition-all"
                                />
                                <text
                                  x={positions[index]?.x || 150}
                                  y={(positions[index]?.y || 150) - 5}
                                  textAnchor="middle"
                                  className="text-xs font-semibold fill-white pointer-events-none"
                                >
                                  {zone.name.split(" ")[0]}
                                </text>
                                <text
                                  x={positions[index]?.x || 150}
                                  y={(positions[index]?.y || 150) + 5}
                                  textAnchor="middle"
                                  className="text-xs font-semibold fill-white pointer-events-none"
                                >
                                  {zone.name.split(" ")[1] || ""}
                                </text>
                                <text
                                  x={positions[index]?.x || 150}
                                  y={(positions[index]?.y || 150) + 15}
                                  textAnchor="middle"
                                  className="text-xs fill-white pointer-events-none"
                                >
                                  {zone.tourists} tourists
                                </text>
                                <text
                                  x={positions[index]?.x || 150}
                                  y={(positions[index]?.y || 150) + 25}
                                  textAnchor="middle"
                                  className="text-xs fill-white pointer-events-none"
                                >
                                  {zone.alerts} alerts
                                </text>
                              </g>
                            )
                          })}
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <h4 className="font-semibold text-sm mb-2">Tourist Density Legend</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                        <span>Safe: Normal activity</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
                        <span>Monitor: Moderate crowd</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
                        <span>Alert: High density/SOS</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border border-orange-200">
                    <CardHeader className="bg-orange-50">
                      <CardTitle className="text-orange-800 text-lg">Zone Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Green Areas</p>
                            <p className="text-xs text-gray-600">Safe zones with normal activity</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Yellow Areas</p>
                            <p className="text-xs text-gray-600">Moderate crowd, keep monitoring</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-red-500 rounded mr-3"></div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">Red Areas</p>
                            <p className="text-xs text-gray-600">
                              High tourist density, SOS alerts, or unusual activity
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-red-200">
                    <CardHeader className="bg-red-50">
                      <CardTitle className="text-red-800 text-lg">Priority Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-2">
                      <Alert className="border-red-200 bg-red-50 p-3">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-800 text-sm">
                          <strong>Red Fort Area:</strong> High tourist density with 5 active alerts
                        </AlertDescription>
                      </Alert>
                      <Alert className="border-yellow-200 bg-yellow-50 p-3">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <AlertDescription className="text-yellow-800 text-sm">
                          <strong>Chandni Chowk:</strong> Moderate risk, 4 alerts requiring attention
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* E-FIR System Tab */}
          <TabsContent value="efir" className="space-y-6">
            <Card className="border-2 border-indigo-200">
              <CardHeader className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                <CardTitle className="flex items-center">
                  <FileText className="w-6 h-6 mr-2" />
                  {t("efirGeneration")} / {t("efirGenerationHindi")}
                </CardTitle>
                <CardDescription className="text-indigo-100">
                  Automated Electronic First Information Report generation for tourist incidents
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="incident-type" className="text-navy-900 font-semibold">
                        Incident Type / घटना का प्रकार
                      </Label>
                      <Select
                        value={efirData.incidentType}
                        onValueChange={(value) => setEfirData({ ...efirData, incidentType: value })}
                      >
                        <SelectTrigger className="border-2 border-indigo-200 focus:border-indigo-500">
                          <SelectValue placeholder="Select incident type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="theft">Theft / चोरी</SelectItem>
                          <SelectItem value="harassment">Harassment / उत्पीड़न</SelectItem>
                          <SelectItem value="fraud">Fraud / धोखाधड़ी</SelectItem>
                          <SelectItem value="assault">Assault / हमला</SelectItem>
                          <SelectItem value="missing">Missing Person / लापता व्यक्ति</SelectItem>
                          <SelectItem value="other">Other / अन्य</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tourist-id" className="text-navy-900 font-semibold">
                        Tourist ID / पर्यटक आईडी
                      </Label>
                      <Select
                        value={efirData.touristId}
                        onValueChange={(value) => setEfirData({ ...efirData, touristId: value })}
                      >
                        <SelectTrigger className="border-2 border-indigo-200 focus:border-indigo-500">
                          <SelectValue placeholder="Select tourist" />
                        </SelectTrigger>
                        <SelectContent>
                          {tourists.map((tourist) => (
                            <SelectItem key={tourist.id} value={tourist.id}>
                              {tourist.name} ({tourist.id})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-navy-900 font-semibold">
                        Incident Location / घटना स्थल
                      </Label>
                      <Input
                        id="location"
                        placeholder="Enter incident location"
                        value={efirData.location}
                        onChange={(e) => setEfirData({ ...efirData, location: e.target.value })}
                        className="border-2 border-indigo-200 focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="severity" className="text-navy-900 font-semibold">
                        Severity Level / गंभीरता स्तर
                      </Label>
                      <Select
                        value={efirData.severity}
                        onValueChange={(value) => setEfirData({ ...efirData, severity: value })}
                      >
                        <SelectTrigger className="border-2 border-indigo-200 focus:border-indigo-500">
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low / कम</SelectItem>
                          <SelectItem value="medium">Medium / मध्यम</SelectItem>
                          <SelectItem value="high">High / उच्च</SelectItem>
                          <SelectItem value="critical">Critical / गंभीर</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-navy-900 font-semibold">
                        Incident Description / घटना विवरण
                      </Label>
                      <Textarea
                        id="description"
                        placeholder="Provide detailed description of the incident..."
                        value={efirData.description}
                        onChange={(e) => setEfirData({ ...efirData, description: e.target.value })}
                        className="min-h-[200px] border-2 border-indigo-200 focus:border-indigo-500"
                      />
                    </div>

                    <Button
                      onClick={generateEFIR}
                      className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold py-3"
                      disabled={
                        !efirData.incidentType || !efirData.touristId || !efirData.location || !efirData.description
                      }
                    >
                      <FileText className="w-5 h-5 mr-2" />
                      Generate E-FIR Draft / ई-एफआईआर ड्राफ्ट जेनरेट करें
                    </Button>
                  </div>
                </div>

                <Card className="border border-gray-200 bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-gray-800 text-lg">Recent E-FIRs / हाल की ई-एफआईआर</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-white rounded border">
                        <div>
                          <span className="font-semibold">EFIR-2024-DEL-001233</span>
                          <span className="text-sm text-gray-600 ml-2">Theft - John Smith</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Completed</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-white rounded border">
                        <div>
                          <span className="font-semibold">EFIR-2024-DEL-001232</span>
                          <span className="text-sm text-gray-600 ml-2">Harassment - Emma Johnson</span>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-white rounded border">
                        <div>
                          <span className="font-semibold">EFIR-2024-DEL-001231</span>
                          <span className="text-sm text-gray-600 ml-2">Fraud - Hans Mueller</span>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
