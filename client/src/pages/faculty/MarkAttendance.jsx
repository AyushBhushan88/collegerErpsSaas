import api from '../../services/api'

export default function MarkAttendance() {
  const submit = async () => {
    // In a real app, you'd select class/subject from a dropdown
    // For demo, we send dummy IDs. Ensure these IDs exist in your MongoDB
    try {
        await api.post('/faculty/attendance', {
          records: [
            { student: '66d000000000000000000001', subject: '66d000000000000000000002', date: new Date(), status: 'PRESENT' }
          ]
        })
        alert('Attendance marked')
    } catch (e) {
        alert('Error: Check console. IDs might be missing.')
        console.error(e)
    }
  }

  return (
      <div className="border p-5 rounded">
        <h3 className="text-xl font-bold mb-3">Attendance</h3>
        <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={submit}>Mark Present (Demo)</button>
      </div>
  )
}
