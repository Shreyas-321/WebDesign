class Employee {
    constructor(id, name, address, salary) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.salary = salary;
    }
}

class EmployeeRepo {
    empList = [];

    addEmp = (emp) => {
        this.empList.push(emp);
    };

    removeEmp = (id) => {
        const index = this.empList.findIndex(e => e.id == id);
        if (index >= 0) {
            this.empList.splice(index, 1);
        }
    };

    updateEmp = (emp) => {
        const index = this.empList.findIndex(e => e.id == emp.id);
        if (index >= 0) {
            this.empList.splice(index, 1, emp);
        }
    };

    getEmp = (id) => {
        return this.empList.find(e => e.id == id);
    };

    getAllEmp = () => {
        return this.empList;
    };
}
