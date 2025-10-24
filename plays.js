window.onload = function () {
  fetchAthletes();
  fetchSports();
  fetchPerformanceData(); // Load existing data at start

  document.getElementById("savep").onclick = function () {
    handleFormSubmit("insert");
  };

  document.getElementById("updatep").onclick = function () {
    handleFormSubmit("updatep");
  };
};

function fetchAthletes() {
  $.ajax({
    url: "index.php?action=get_athletes_dropdown", // Update to your actual PHP endpoint
    type: "GET",
    dataType: "json",
    success: function (res) {
      const dropdown = $("#idnumber");
      dropdown.empty().append('<option value="">Select Athlete</option>');
      res.data.forEach((a) => {
        dropdown.append(`<option value="${a.idnumber}">${a.fullname}</option>`);
      });
    },
    error: () => alert("Failed to load athletes"),
  });
}

function fetchSports() {
  $.ajax({
    url: "sports.php?action=get_sports_dropdown", // Update to your actual PHP endpoint
    type: "GET",
    dataType: "json",
    success: function (res) {
      const dropdown = $("#sportid");
      dropdown.empty().append('<option value="">Select Sport</option>');
      res.data.forEach((s) => {
        dropdown.append(`<option value="${s.sportid}">${s.sportname}</option>`);
      });
    },
    error: () => alert("Failed to load sports"),
  });
}

function handleFormSubmit(action) {
  const payload = {
    action: action,
    idnumber: $("#idnumber").val(),
    sportid: $("#sportid").val(),
    eventname: $("#eventname").val(),
    coach: $("#coach").val(),
    rank: $("#rank").val(),
    remarks: $("#remarks").val(),
    schoolyr: $("#schoolyr").val(),
    semester: $("input[name='semester']:checked").val()
  };

  if (!payload.semester) {
    alert("Please select a semester.");
    return;
  }

  $.ajax({
    url: "plays.php",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(payload),
    success: function (res) {
      if (res.status === "success") {
        alert("Success!");
        fetchPerformanceData(); // Refresh table after successful insert/update
        document.getElementById("playsForm").reset(); // Optional: reset form
      } else {
        alert(res.data.title);
      }
    },
    error: function () {
      alert("Server error. Please try again.");
    }
  });
}

function fetchPerformanceData() {
  $.ajax({
    url: "plays.php?action=fetch", // Update with your actual fetch URL
    type: "GET",
    dataType: "json",
    success: function (res) {
      const tbody = $("#athlete_performance").empty();
      res.data.forEach((row) => {
        tbody.append(`
          <tr>
            <td>${row.plays_id}</td>
            <td>${row.idnumber}</td>
            <td>${row.sportid}</td>
            <td>${row.eventname}</td>
            <td>${row.coach}</td>
            <td>${row.rank}</td>
            <td>${row.remarks}</td>
            <td>${row.schoolyr}</td>
            <td>${row.semester}</td>
          </tr>
        `);
      });
    },
    error: function () {
      alert("Failed to fetch data.");
    },
  });
}
