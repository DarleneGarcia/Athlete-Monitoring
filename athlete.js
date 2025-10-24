window.onload = function () {
	console.log("JS running");

	const API_URL = "http://127.0.0.1/Athlete_System/index.php";
	 // Back button
	 document.getElementById("back").onclick = function () {
		window.location.href = "main.html";
	  };
	// SAVE
	document.getElementById("save").onclick = function () {
		const idnumber = document.getElementById("idnumber").value;
		const firstname = document.getElementById("firstname").value;
		const middlename = document.getElementById("middlename").value;
		const lastname = document.getElementById("lastname").value;
		const address = document.getElementById("address").value;
		const course = document.getElementById("course").value;
		const yearlevel = document.getElementById("yearlevel").value;
		const bdate = document.getElementById("bdate").value;

		let gender = "";
		if (document.getElementById("dot-1").checked) gender = "Male";
		if (document.getElementById("dot-2").checked) gender = "Female";
		if (document.getElementById("dot-3").checked) gender = "Prefer not to say";

		console.log("Sending:", { idnumber, firstname, middlename, lastname, address, course, yearlevel, bdate, gender });

		const xhttp = new XMLHttpRequest();
		xhttp.onload = function () {
			console.log("Response:", this.responseText);
			if (xhttp.readyState === 4 && xhttp.status === 200) {
				try {
					const response = JSON.parse(this.responseText);
					alert(response.status === "success" ? "Submitted successfully!" : response.data.title);
					if (response.status === "success") clearForm();
				} catch (e) {
					alert("Error parsing response: " + e.message);
				}
			} else {
				alert("Request failed: " + xhttp.status);
			}
		};

		xhttp.open("POST", API_URL, true);
		xhttp.setRequestHeader("Content-Type", "application/json");
		xhttp.send(JSON.stringify({
			idnumber, lastname, firstname, middlename, address, course, yearlevel, bdate, gender
		}));
	};

	// DELETE 
	document.getElementById("delete").onclick = function () {
		const idnumber = document.getElementById("idnumber").value;

		if (!idnumber) {
			alert("Please enter the Student ID to delete.");
			return;
		}

		const xhttp = new XMLHttpRequest();
		xhttp.onload = function () {
			console.log("Delete Response:", this.responseText);
			alert("Deleted successfully.");
			clearForm();
		};
		xhttp.open("POST", API_URL, true);
		xhttp.setRequestHeader("Content-Type", "application/json");
		xhttp.send(JSON.stringify({ action: "delete", idnumber }));
	};

	// UPDATE
	document.getElementById("update").onclick = function () {
		const idnumber = document.getElementById("idnumber").value.trim();
		const firstname = document.getElementById("firstname").value.trim();
		const middlename = document.getElementById("middlename").value.trim();
		const lastname = document.getElementById("lastname").value.trim();
		const address = document.getElementById("address").value.trim();
		const course = document.getElementById("course").value.trim();
		const yearlevel = document.getElementById("yearlevel").value.trim();
		const bdate = document.getElementById("bdate").value.trim();

		let gender = "";
		if (document.getElementById("dot-1").checked) gender = "Male";
		else if (document.getElementById("dot-2").checked) gender = "Female";
		else if (document.getElementById("dot-3").checked) gender = "Prefer not to say";

		if (!idnumber || !firstname || !middlename || !lastname || !address || !course || !yearlevel || !bdate || !gender) {
			alert("Please fill in all fields before updating.");
			return;
		}

		const xhttp = new XMLHttpRequest();
		xhttp.onload = function () {
			console.log("Update Response:", this.responseText);
			try {
				const response = JSON.parse(this.responseText);
				alert(response.status === "success" ? "Updated successfully." : response.data.title);
				if (response.status === "success") clearForm();
			} catch (e) {
				alert("Error parsing server response.");
			}
		};
		xhttp.open("POST", API_URL, true);
		xhttp.setRequestHeader("Content-Type", "application/json");
		xhttp.send(JSON.stringify({
			action: "update",
			idnumber, firstname, middlename, lastname, address,
			course, yearlevel, bdate, gender
		}));
	};

	// DISPLAY
	document.getElementById("display").onclick = function () {
		document.body.style.flexDirection = "column";
		document.body.style.alignItems = "center";

		const idnumber = document.getElementById("idnumber").value.trim();

		const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            const data = JSON.parse(this.responseText);
            if (Array.isArray(data)) {
                let oldWrapper = document.getElementById("table-wrapper");
                if (oldWrapper) oldWrapper.remove();

                const wrapper = document.createElement("div");
                wrapper.id = "table-wrapper";
                wrapper.style.margin = "20px auto";
                wrapper.style.width = "90%";
                wrapper.style.overflowX = "auto";
                wrapper.style.padding = "20px";
                wrapper.style.backgroundColor = "#fdfdfd";
                wrapper.style.border = "1px solid #ddd";
                wrapper.style.borderRadius = "12px";
                wrapper.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.1)";
                wrapper.style.boxSizing = "border-box";

                const table = document.createElement("table");
                table.id = "display-table";
                table.style.borderCollapse = "separate";
				table.style.borderSpacing = "0";
				table.style.borderRadius = "12px";
				table.style.overflow = "hidden";
                table.style.width = "100%";
                table.style.textAlign = "left";
                table.style.backgroundColor = "white";
                table.style.fontFamily = "Arial, sans-serif";
                table.style.zIndex = "2";
                table.style.boxShadow = "0 2px 15px rgba(64,64,64,.7)";
                table.style.borderRadius = "12px";

                const style = document.createElement('style');
                style.textContent = `
                    td, th {
                        padding: 15px 20px;
                        text-align: center;
                    }
                    th {
                        background-color: #9b59b6;
                        color: #fafafa;
                        font-family: 'Open Sans', Sans-serif;
                        font-weight: 200;
                        text-transform: uppercase;
                    }
                    tr {
                        background-color: #fafafa;
                    }
                    tr:nth-child(even) {
                        background-color: #eeeeee;
                    }
                `;
                document.head.appendChild(style);

                table.innerHTML = `
                    <tr>
                        <th>ID Number</th><th>Last Name</th><th>First Name</th><th>Middle Name</th><th>Address</th><th>Course</th><th>Year Level</th><th>Birth Date</th><th>Gender</th>
                    </tr>`;

                data.forEach(row => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td>${row.idnumber}</td>
                        <td>${row.lastname}</td>
                        <td>${row.firstname}</td>
                        <td>${row.middlename}</td>
						<td>${row.address}</td>
						<td>${row.course}</td>
						<td>${row.yearlevel}</td>
						<td>${row.birthdate}</td>
						<td>${row.gender}</td>
                    `;
                    table.appendChild(tr);
                });

                wrapper.appendChild(table);
                document.body.appendChild(wrapper);
            } 
		}
		const url = idnumber
			? `${API_URL}?action=display&id=${encodeURIComponent(idnumber)}`
			: `${API_URL}?action=display`;

		xhttp.open("GET", url, true);
		xhttp.send();
	};

	function clearForm() {
		document.getElementById("idnumber").value = "";
		document.getElementById("firstname").value = "";
		document.getElementById("middlename").value = "";
		document.getElementById("lastname").value = "";
		document.getElementById("address").value = "";
		document.getElementById("course").value = "";
		document.getElementById("yearlevel").value = "";
		document.getElementById("bdate").value = "";
		document.getElementById("dot-1").checked = false;
		document.getElementById("dot-2").checked = false;
		document.getElementById("dot-3").checked = false;
	}
};
