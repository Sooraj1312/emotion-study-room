import { useRoom } from '../context/RoomContext'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function ProductivityChart() {
  const { sessions } = useRoom()

  // Group sessions by date (simple aggregation)
  const dataByDate = sessions.reduce((acc, session) => {
    const date = new Date(session.date).toLocaleDateString()
    acc[date] = (acc[date] || 0) + session.minutes
    return acc
  }, {})

  const labels = Object.keys(dataByDate)
  const values = Object.values(dataByDate)

  const data = {
    labels,
    datasets: [
      {
        label: 'Minutes Studied',
        data: values,
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  }

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
      <h3 className="text-lg font-semibold mb-2">📊 Productivity Tracker</h3>
      {sessions.length === 0 ? (
        <p className="text-sm text-gray-400">No sessions yet. Start the timer!</p>
      ) : (
        <Bar data={data} options={options} />
      )}
    </div>
  )
}