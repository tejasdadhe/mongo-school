export const collectionOptions = ['students', 'courses', 'enrollments']

export const sampleQuery = `{
  "grade": { "$gte": 85 },
  "status": "active"
}`

export const samplePipeline = `[
  { "$match": { "status": "active" } },
  { "$group": { "_id": "$course", "averageGrade": { "$avg": "$grade" } } },
  { "$sort": { "averageGrade": -1 } }
]`

export const sampleSchema = `{
  "studentId": "ObjectId",
  "name": "string",
  "email": "string",
  "grade": "number",
  "status": ["active", "inactive"],
  "course": "string",
  "createdAt": "date"
}`

export const sampleOutput = [
  {
    _id: '66b1fbf911a20a51f2710001',
    name: 'Maya Shah',
    email: 'maya.shah@example.com',
    course: 'Database Systems',
    grade: 94,
    status: 'active',
  },
  {
    _id: '66b1fbf911a20a51f2710002',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@example.com',
    course: 'Application Design',
    grade: 88,
    status: 'active',
  },
]
