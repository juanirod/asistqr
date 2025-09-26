"use client"
import { useState } from "react"
import { QrReader } from "react-qr-reader"

type Attendee = {
  id: number
  name: string
  qrCode: string
  attended: boolean
}

export default function AttendancePage() {
  const [attendees, setAttendees] = useState<Attendee[]>([
    { id: 1, name: "Juani", qrCode: "abc123", attended: false },
    { id: 2, name: "Lola", qrCode: "xyz789", attended: false },
    { id: 3, name: "Mauro", qrCode: "qr456", attended: false },
  ])

  const handleScan = (result: string | null) => {
    if (!result) return

    setAttendees(prev =>
      prev.map(a =>
        a.qrCode === result ? { ...a, attended: true } : a
      )
    )
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">Control de Asistencias</h1>

      {/* Scanner */}
      <div className="w-64 h-64 mx-auto">
        <QrReader
          onResult={(result, error) => {
            if (!!result) handleScan(result.getText())
            if (!!error) console.warn(error)
          }}
          constraints={{ facingMode: "environment" }}
        />
      </div>

      {/* Lista */}
      <ul className="space-y-2">
        {attendees.map(a => (
          <li
            key={a.id}
            className={`p-2 border rounded ${a.attended ? "line-through text-gray-500" : ""
              }`}
          >
            {a.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
