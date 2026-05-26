// const recordsContainer =
//     document.getElementById("recordsContainer");

// const searchInput =
//     document.getElementById("searchInput");

// // ======================
// // GLOBAL ARRAY
// // ======================

// let allRecords = [];


// // ======================
// // DISPLAY RECORDS
// // ======================

// function displayRecords(records) {

//     // Clear Previous Data

//     recordsContainer.innerHTML = "";

//     // No Data Found

//     if (records.length === 0) {

//         recordsContainer.innerHTML = `

//             <div class="empty">

//                 No Parcel Found

//             </div>
//         `;

//         return;
//     }

//     // Latest First

//     records.reverse().forEach(item => {

//         // Fix Google Drive Image URL

//         let photoUrl =
//             item.photo.replace(
//                 "https://drive.google.com/file/d/",
//                 "https://drive.google.com/thumbnail?id="
//             ).replace(
//                 "/view?usp=drivesdk",
//                 "&sz=w1000"
//             );

//         // Create Card

//         recordsContainer.innerHTML += `

//             <div class="card">

//                 <div class="card-image">

//                     <img
//                         src="${photoUrl}"
//                         alt="Parcel Photo"
//                         loading="lazy">

//                 </div>

//                 <div class="card-content">

//                     <h2 class="receiver-name">

//                         ${item.receiverName}

//                     </h2>

//                     <div class="info">

//                         <span>Tracking:</span>

//                         ${item.trackingNumber}

//                     </div>

//                     <div class="info">

//                         <span>Phone:</span>

//                         ${item.phoneNumber}

//                     </div>

//                     <div class="info">

//                         <span>Date:</span>

//                         ${new Date(item.date)
//                 .toLocaleString()}

//                     </div>

//                     <div class="status">

//                         Received

//                     </div>

//                 </div>

//             </div>
//         `;
//     });
// }


// // ======================
// // GET DATA
// // ======================

// async function getData() {

//     try {

//         const response =
//             await fetch(
//                 "https://script.google.com/macros/s/AKfycbxxgEaPgVKjG5IlY9lEmgm-uW0KvvHPgYyrcGEY_UajqpSi3TqjLXZxmxSoTepTAMLq/exec"
//             );

//         // Convert Response To JSON

//         const result =
//             await response.json();

//         console.log(result);

//         // Check Data Exists

//         if (result.success && result.data.length > 0) {

//             // Save All Data

//             allRecords =
//                 result.data;

//             // Display All Records

//             displayRecords(allRecords);

//         } else {

//             recordsContainer.innerHTML = `

//                 <div class="empty">

//                     No Data Found

//                 </div>
//             `;
//         }

//     } catch (error) {

//         console.log("Fetch Error:", error);

//         recordsContainer.innerHTML = `

//             <div class="empty">

//                 Failed To Load Data

//             </div>
//         `;
//     }
// }


// // ======================
// // SEARCH FUNCTION
// // ======================

// searchInput.addEventListener("keyup", function () {

//     const searchValue =
//         searchInput.value
//             .toLowerCase()
//             .trim();

//     const filteredRecords =
//         allRecords.filter(item =>

//             item.trackingNumber
//                 .toLowerCase()
//                 .includes(searchValue)
//         );

//     // Show Filtered Data

//     displayRecords(filteredRecords);
// });


// // ======================
// // RUN FUNCTION
// // ======================

// getData();




const recordsContainer =
    document.getElementById("recordsContainer");

const searchInput =
    document.getElementById("searchInput");

const paginationContainer =
    document.getElementById("pagination");


// ======================
// GLOBAL VARIABLES
// ======================

let allRecords = [];

let filteredRecords = [];

let currentPage = 1;

const itemsPerPage = 5;


// ======================
// DISPLAY RECORDS
// ======================

function displayRecords(records) {

    // Clear Previous Data

    recordsContainer.innerHTML = "";

    // Pagination Start & End

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const endIndex =
        startIndex + itemsPerPage;

    // Paginated Data

    const paginatedRecords =
        records.slice(startIndex, endIndex);

    // No Data Found

    if (paginatedRecords.length === 0) {

        recordsContainer.innerHTML = `

            <div class="empty">

                No Parcel Found

            </div>
        `;

        return;
    }

    // Latest First

    paginatedRecords.reverse().forEach(item => {

        // Fix Google Drive Image URL

        let photoUrl =
            item.photo.replace(
                "https://drive.google.com/file/d/",
                "https://drive.google.com/thumbnail?id="
            ).replace(
                "/view?usp=drivesdk",
                "&sz=w1000"
            );

        // Create Card

        recordsContainer.innerHTML += `

            <div class="card">

                <div class="card-image">

                    <img
                        src="${photoUrl}"
                        alt="Parcel Photo"
                        loading="lazy">

                </div>

                <div class="card-content">

                    <h2 class="receiver-name">

                        ${item.receiverName}

                    </h2>

                    <div class="info">

                        <span>Tracking:</span>

                        ${item.trackingNumber}

                    </div>

                    <div class="info">

                        <span>Phone:</span>

                        ${item.phoneNumber}

                    </div>

                    <div class="info">

                        <span>Date:</span>

                        ${new Date(item.date)
                .toLocaleString()}

                    </div>

                    <div class="status">

                        Received

                    </div>

                </div>

            </div>
        `;
    });

    // Show Pagination

    createPagination(records);
}


// ======================
// PAGINATION
// ======================

function createPagination(records) {

    paginationContainer.innerHTML = "";

    const totalPages =
        Math.ceil(
            records.length / itemsPerPage
        );

    for (let i = 1; i <= totalPages; i++) {

        paginationContainer.innerHTML += `

            <button
                class="page-btn ${currentPage === i ? "active" : ""}"
                onclick="changePage(${i})">

                ${i}

            </button>
        `;
    }
}


// ======================
// CHANGE PAGE
// ======================

function changePage(page) {

    currentPage = page;

    displayRecords(filteredRecords);
}


// ======================
// GET DATA
// ======================

async function getData() {

    try {

        const response =
            await fetch(
                "https://script.google.com/macros/s/AKfycbxxgEaPgVKjG5IlY9lEmgm-uW0KvvHPgYyrcGEY_UajqpSi3TqjLXZxmxSoTepTAMLq/exec"
            );

        // Convert Response To JSON

        const result =
            await response.json();

        console.log(result);

        // Check Data Exists

        if (result.success && result.data.length > 0) {

            // Save All Data

            allRecords =
                result.data;

            filteredRecords =
                [...allRecords];

            // Display All Records

            displayRecords(filteredRecords);

        } else {

            recordsContainer.innerHTML = `

                <div class="empty">

                    No Data Found

                </div>
            `;
        }

    } catch (error) {

        console.log("Fetch Error:", error);

        recordsContainer.innerHTML = `

            <div class="empty">

                Failed To Load Data

            </div>
        `;
    }
}


// ======================
// SEARCH FUNCTION
// ======================

searchInput.addEventListener("keyup", function () {

    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();

    filteredRecords =
        allRecords.filter(item =>

            item.trackingNumber
                .toLowerCase()
                .includes(searchValue)
        );

    // Reset Page

    currentPage = 1;

    // Show Filtered Data

    displayRecords(filteredRecords);
});


// ======================
// RUN FUNCTION
// ======================

getData();