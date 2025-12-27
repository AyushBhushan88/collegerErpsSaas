export const calculateGPA = (marks) => {
  let totalWeighted = 0
  let totalWeight = 0

  marks.forEach(m => {
    const percentage = (m.marksObtained / m.exam.maxMarks) * 100
    let gradePoint = 0

    if (percentage >= 90) gradePoint = 10
    else if (percentage >= 80) gradePoint = 9
    else if (percentage >= 70) gradePoint = 8
    else if (percentage >= 60) gradePoint = 7
    else if (percentage >= 50) gradePoint = 6

    totalWeighted += gradePoint * m.exam.weightage
    totalWeight += m.exam.weightage
  })

  return totalWeight === 0 ? 0 : (totalWeighted / totalWeight).toFixed(2)
}
