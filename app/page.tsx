"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, MapPin } from "lucide-react"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState("")
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const { t } = useTranslation()

  const handleLogin = () => {
    if (selectedRole === "tourist") {
      window.location.href = "/tourist-dashboard"
    } else if (selectedRole === "police") {
      window.location.href = "/police-dashboard"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
      {/* Government Header */}
      <header className="bg-white border-b-4 border-orange-500 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-center space-x-4 flex-1">
              <div className="w-20 h-20 flex items-center justify-center">
                <img
                  src="/images/indian-national-emblem.jpeg"
                  alt="Indian National Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-bold text-navy-900">{t("govOfIndia")}</h1>
                <h2 className="text-xl font-semibold text-navy-700">{t("govOfIndiaHindi")}</h2>
                <p className="text-sm text-gray-600">{t("touristSafetyPortal")}</p>
              </div>
            </div>
            <div className="absolute top-4 right-4">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="shadow-xl border-2 border-orange-200 rounded-lg bg-white overflow-hidden">
            <div className="text-center px-6 py-6 rounded-t-lg bg-gradient-to-r from-orange-500 via-white to-green-600 border-b-2 border-orange-300">
              <h2 className="text-2xl font-bold mb-2 text-gray-900">Secure Tourism</h2>
              <p className="text-gray-800 font-medium">सुरक्षित पर्यटन पोर्टल लॉगिन</p>
            </div>

            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="role" className="text-navy-900 font-semibold">
                  {t("selectRole")} / {t("selectRoleHindi")}
                </Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="border-2 border-orange-200 focus:border-orange-500">
                    <SelectValue placeholder="Choose your access level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tourist">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-green-600" />
                        <span>
                          {t("tourist")} / {t("touristHindi")}
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="police">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-orange-600" />
                        <span>
                          {t("touristPolice")} / {t("touristPoliceHindi")}
                        </span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-navy-900 font-semibold">
                    {t("username")} / {t("usernameHindi")}
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-navy-900 font-semibold">
                    {t("password")} / {t("passwordHindi")}
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="border-2 border-orange-200 focus:border-orange-500"
                  />
                </div>
              </div>

              <Button
                onClick={handleLogin}
                disabled={!selectedRole || !credentials.username || !credentials.password}
                className="w-full bg-gradient-to-r from-orange-600 to-green-600 hover:from-orange-700 hover:to-green-700 text-white font-semibold py-3 text-lg"
              >
                <MapPin className="w-5 h-5 mr-2" />
                {t("secureLogin")} / {t("secureLoginHindi")}
              </Button>

              <div className="text-center text-sm text-gray-600 space-y-1">
                <p>{t("satyamevJayate")}</p>
                <p className="text-xs">{t("truthAloneTriumphs")}</p>
              </div>
            </CardContent>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2024 {t("govOfIndia")} | {t("govOfIndiaHindi")} | All Rights Reserved
          </p>
          <p className="text-xs text-gray-400 mt-2">Ministry of Tourism & Home Affairs</p>
        </div>
      </footer>
    </div>
  )
}
