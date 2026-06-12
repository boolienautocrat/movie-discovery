import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function SkeletonCard() {
  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm">
      <Skeleton height={256} className="mb-3 rounded-md" />
      <Skeleton width="60%" height={24} className="mb-2" />
      <Skeleton width="40%" height={16} />
    </div>
  )
}