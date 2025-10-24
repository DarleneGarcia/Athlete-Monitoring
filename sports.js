window.onload = function () {
    console.log("JS running");

    // save
    document.getElementById("saves").onclick = function () {
        const sportid = document.getElementById("sportid")?.value;
        const sportname = document.getElementById("sportname")?.value;
        const sportdes = document.getElementById("sportdes")?.value;

        let sporttype = "";
        if (document.getElementById("dot-1").checked) sporttype = "Individual Sports";
        if (document.getElementById("dot-2").checked) sporttype = "Dual Sports";
        if (document.getElementById("dot-3").checked) sporttype = "Team Sports";

        console.log("Sending:", { sportid, sportname, sporttype, sportdes });

        const xhttp = new XMLHttpRequest();

        xhttp.onload = function () {
            console.log("Response:", this.responseText);
            if (xhttp.readyState === 4 && xhttp.status === 200) {
                try {
                    const response = JSON.parse(this.responseText);
                    alert(response.status === "success" ? "Submitted successfully!" : response.data.title);
                } catch (e) {
                    alert("Error parsing response: " + e.message);
                    console.error("Parsing error:", e, this.responseText);
                }
            } else {
                alert("Request failed: " + xhttp.status);
            }
        };

        xhttp.open("POST", "http://127.0.0.1/Athlete_System/sports.php", true);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify({
            sportid: sportid,
            sportname: sportname,
            sporttype: sporttype,
            sportdes: sportdes
        }));
    };

    // delete
    document.getElementById("deletes").onclick = function () {
        const sportid = document.getElementById("sportid").value;

        if (!sportid) {
            alert("Please enter the Sports ID to delete.");
            return;
        }

        const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            console.log("Delete Response:", this.responseText);
            try {
                const res = JSON.parse(this.responseText);
                alert(res.status === "success" ? "Deleted successfully." : res.data.title);
            } catch (err) {
                alert("Error parsing response.");
                console.error("Parsing error:", err, this.responseText);
            }
        };
        xhttp.open("POST", "http://127.0.0.1/Athlete_System/sports.php", true);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify({ action: "deletes", sportid }));
    };

    // displays
    document.getElementById("displays").onclick = function () {
        document.body.style.flexDirection = "column";
        document.body.style.alignItems = "center";

        const sportid = document.getElementById("sportid").value.trim();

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
                table.style.borderCollapse = "collapse";
                table.style.width = "100%";
                table.style.textAlign = "left";
                table.style.backgroundColor = "white";
                table.style.fontFamily = "Arial, sans-serif";
                table.style.zIndex = "2";
                table.style.borderCollapse = "collapse";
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
                        <th>Sport ID</th><th>Sport Name</th><th>Sports Type</th><th>Description</th>
                    </tr>`;

                data.forEach(row => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td>${row.sportid}</td>
                        <td>${row.sportname}</td>
                        <td>${row.sporttype}</td>
                        <td>${row.sportdes}</td>
                    `;
                    table.appendChild(tr);
                });

                wrapper.appendChild(table);
                document.body.appendChild(wrapper);
            } else {
                console.error("Invalid data format:", data);
            }
        };

        const url = sportid
            ? `http://127.0.0.1/Athlete_System/sports.php?action=displays&id=${encodeURIComponent(sportid)}`
            : "http://127.0.0.1/Athlete_System/sports.php?action=displays";

        xhttp.open("GET", url, true);
        xhttp.send();
    };

    // update
    document.getElementById("updates").onclick = function () {
        const sportid = document.getElementById("sportid")?.value;
        const sportname = document.getElementById("sportname")?.value;
        const sportdes = document.getElementById("sportdes")?.value;

        let sporttype = "";
        if (document.getElementById("dot-1").checked) sporttype = "Individual Sports";
        if (document.getElementById("dot-2").checked) sporttype = "Dual Sports";
        if (document.getElementById("dot-3").checked) sporttype = "Team Sports";

        if (!sportid) {
            alert("Sport ID is required for update.");
            return;
        }

        console.log("Updating:", { sportid, sportname, sporttype, sportdes });

        const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            console.log("Update Response:", this.responseText);
            try {
                const res = JSON.parse(this.responseText);
                alert(res.status === "success" ? "Updated successfully!" : res.data.title);
            } catch (e) {
                alert("Error parsing response: " + e.message);
                console.error("Parsing error:", e, this.responseText);
            }
        };

        xhttp.open("POST", "http://127.0.0.1/Athlete_System/sports.php", true);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify({
            action: "updates",
            sportid,
            sportname,
            sporttype,
            sportdes
        }));
    };

    // Back button
    document.getElementById("back").onclick = function () {
        window.location.href = "main.html";
    };
};
