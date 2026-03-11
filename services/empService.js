const host = "http://localhost:8000/api/"
const endponit = "employees"

async function getEmployees() {
    const url = host + endponit
    const res = await fetch(url)
    const data = await res.json()
    return data
}
async function getPosition() {
    const url = host + "positions"
    const res = await fetch(url)
    const data = await res.json()
    return data
}

async function mixEmployeeWithPosition() {
    const employees = (await getEmployees()).data
    const positions = (await getPosition()).data
    const result = employees.map(emp => {
        const position = positions.find(p => p.id === emp.positionId)

        return {
            id: emp.id,
            name: emp.name,
            city: emp.city,
            salary: emp.salary,
            position: position ? position.name : "nem értelmezett"
        }
    })

    return result
}

export { mixEmployeeWithPosition }