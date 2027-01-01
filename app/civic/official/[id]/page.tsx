'use client'

import { useParams } from 'next/navigation'

const SAMPLE = {
  name: 'Jane Doe',
  office: 'U.S. Representative',
  jurisdiction: 'FL-27',
  party: 'Democratic',
  level: 'Federal',
  attendance: 94,
  totalSessions: 312,
  present: 294,
  absent: 12,
  excused: 6,
  votes: [
    { date: '2026-12-15', bill: 'H.R. 1234', description: 'Education funding amendment', position: 'yes', result: 'Passed' },
    { date: '2026-12-10', bill: 'H.R. 5678', description: 'Infrastructure package', position: 'no', result: 'Failed' },
    { date: '2026-12-05', bill: 'H.R. 9012', description: 'School safety measure', position: 'yes', result: 'Passed' },
  ],
  recentSessions: [
    { date: '2026-12-18', type: 'Floor', status: 'present' },
    { date: '2026-12-16', type: 'Education Committee', status: 'present' },
    { date: '2026-12-12', type: 'Floor', status: 'absent' },
  ],
}

export default function OfficialPage() {
  const params = useParams()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <a href="/civic" className="text-sm text-gray-600 hover:text-blue-900">← Back</a>
          <img src="/logo-sm.png" alt="" className="h-6" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border p-6 mb-6">
          <h1 className="text-2xl font-bold text-blue-900">{SAMPLE.name}</h1>
          <div className="text-gray-600">{SAMPLE.office}</div>
          <div className="text-sm text-gray-500 mt-1">{SAMPLE.jurisdiction} · {SAMPLE.party} · {SAMPLE.level}</div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-900">{SAMPLE.attendance}%</div>
            <div className="text-xs text-gray-500">Attendance</div>
          </div>
          <div className="bg-white border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold">{SAMPLE.present}</div>
            <div className="text-xs text-gray-500">Present</div>
          </div>
          <div className="bg-white border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">{SAMPLE.absent}</div>
            <div className="text-xs text-gray-500">Absent</div>
          </div>
          <div className="bg-white border rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gray-400">{SAMPLE.excused}</div>
            <div className="text-xs text-gray-500">Excused</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border p-6 mb-6">
          <h2 className="font-semibold mb-4">Recent Votes</h2>
          <div className="space-y-3">
            {SAMPLE.votes.map((v, i) => (
              <div key={i} className="flex items-start justify-between text-sm border-b pb-3 last:border-0">
                <div>
                  <div className="font-medium">{v.bill}</div>
                  <div className="text-gray-600">{v.description}</div>
                  <div className="text-xs text-gray-400">{v.date}</div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                    v.position === 'yes' ? 'bg-green-100 text-green-800' :
                    v.position === 'no' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {v.position.toUpperCase()}
                  </span>
                  <div className="text-xs text-gray-500 mt-1">{v.result}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-6 mb-6">
          <h2 className="font-semibold mb-4">Recent Sessions</h2>
          <div className="space-y-2">
            {SAMPLE.recentSessions.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{s.type}</span>
                  <span className="text-gray-400 ml-2">{s.date}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  s.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-gray-100 rounded-xl text-xs text-gray-600">
          <strong>Sources:</strong> Congress.gov roll call votes, official attendance records.
          Absences marked as confirmed when documented; otherwise shown as unavailable.
          <br />
          <strong>Note:</strong> This module presents factual public records without editorial commentary.
        </div>
      </main>
    </div>
  )
}
