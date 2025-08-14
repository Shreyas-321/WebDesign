
        function showMessage(msg, color = "#d32f2f") {
    const msgDiv = document.getElementById('message');
    msgDiv.textContent = msg;
    msgDiv.style.color = color;
        
}
 
    function getUsers() {
        // Get users array from localStorage or return empty array
        return JSON.parse(localStorage.getItem('users') || '[]');
    }

    function setUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    function signUp(username, password) {
        if (username && password) {
            let users = getUsers();
            // Check if username already exists
            if (users.some(user => user.username === username)) {
                 showMessage('Username already exists!');
                return;
            }
            users.push({ username, password });
            setUsers(users);
            showMessage('Sign up successful!');
        } else {
            showMessage('Please enter username and password.');
        }
    }

    function signIn(username, password) {
       // const username = document.getElementById('username').value.trim();
        //const password = document.getElementById('password').value;
        let users = getUsers();
        if (users.some(user => user.username === username && user.password === password)) {
              localStorage.setItem('currentUser', username);
            showMessage('Sign in successful!');
        } else {
            showMessage('Invalid username or password.');
        }
    }

    

