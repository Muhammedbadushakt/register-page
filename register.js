class Person {
    constructor(username, password, confirm, name, dob, number, email, address, userarray = []) {
        this.userarray = userarray;
        this.username = username;
        this.password = password;
        this.confirm = confirm;
        this.name = name;
        this.dob = dob;
        this.number = number;
        this.email = email;
        this.address = address;
    }

    isValid() {
        return (
            this._username &&
            this._password &&
            this._confirm &&
            this._name &&
            this._dob &&
            this._number &&
            this._email &&
            this._address
        );
    }

    set username(value) {
        if (this.userarray.includes(value)) {
            document.getElementById("info-username").textContent = "Username exists";
        } else if (value.trim() === "") {
            document.getElementById("info-username").textContent = "Username required";
        } else {
            this._username = value;
        }
    }
    get username() {
        return this._username;
    }

    set password(value) {
        const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (strongPassword.test(value)) {
            this._password = value;
        } else {
            document.getElementById("info-password").textContent =
                "Password must be at least 8 chars, include uppercase, number, and special character.";
        }
    }
    get password() {
        return this._password;
    }

    set confirm(value) {
        if (this._password === value) {
            this._confirm = value;
        } else {
            document.getElementById("info-confirm").textContent = "Password not matching";
        }
    }
    get confirm() {
        return this._confirm;
    }

    set name(value) {
        if (typeof value === "string" && value.trim() !== "") {
            this._name = value;
        } else {
            document.getElementById("info-name").textContent = "Name should be string";
        }
    }
    get name() {
        return this._name;
    }

    set dob(value) {
        this._dob = value;
    }
    get dob() {
        return this._dob;
    }

    set number(value) {
        if (/^[0-9]{10}$/.test(value)) {
            this._number = value;
        } else {
            document.getElementById("info-number").textContent = "Invalid number";
        }
    }
    get number() {
        return this._number;
    }

    set email(value) {
        if (value.includes("@")) {
            this._email = value;
        } else {
            document.getElementById("info-email").textContent = "Invalid format";
        }
    }
    get email() {
        return this._email;
    }

    set address(value) {
        this._address = value;
    }
    get address() {
        return this._address;
    }

    get info() {
        return {
            username: this._username,
            name: this._name,
            dob: this._dob,
            number: this._number,
            email: this._email,
            address: this._address,
        };
    }
}

let user = ["123@", "abc", "ang"];

document.getElementById("register-btn").onclick = function () {
    let p1 = new Person(
        document.getElementById("username").value,
        document.getElementById("password").value,
        document.getElementById("confirm").value,
        document.getElementById("name").value,
        document.getElementById("birth").value,
        document.getElementById("number").value,
        document.getElementById("email").value,
        document.getElementById("address").value,
        user
    );

    if (p1.isValid()) {
        user.push(p1.username);
        window.alert("Registered Successfully");
        window.location.href = "user-interface.html";
    } else {
        document.getElementById("register-info").textContent = "Please fix the errors ❌";
    }
};
