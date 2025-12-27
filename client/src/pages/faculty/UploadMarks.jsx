import api from '../../services/api'

export default function UploadMarks() {
  const submit = async () => {
    try {
        await api.post('/faculty/marks', {
          records: [
            { student: '66d000000000000000000001', subject: '66d000000000000000000002', exam: '66d000000000000000000003', marksObtained: 78 }
          ]
        })
        alert('Marks uploaded')
    } catch (e) {
        alert('Error uploading marks')
    }
  }

  return (
      <div className="border p-5 rounded">
        <h3 className="text-xl font-bold mb-3">Marks</h3>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={submit}>Upload Marks (Demo)</button>
      </div>
  )
}
