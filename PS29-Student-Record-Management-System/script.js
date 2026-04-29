
const API = "http://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {
    const f = document.getElementById("form");
    const id = document.getElementById("id");
    const name = document.getElementById("name");
    const roll = document.getElementById("roll");
    const branch = document.getElementById("branch");
    const list = document.getElementById("list");

    f.onsubmit = async e => {
        e.preventDefault();

        let data = {
            name: name.value,
            roll: roll.value,
            branch: branch.value
        };

        if (id.value) {
            await fetch(`${API}/update/${id.value}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
        } else {
            await fetch(`${API}/add`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
        }

        f.reset();
        load();
    };

    async function load() {
        let res = await fetch(`${API}/all`);
        let data = await res.json();

        list.innerHTML = "";
        data.forEach(d => {
            list.innerHTML += `
            <li>
            ${d.name} ${d.roll} ${d.branch}
            <button onclick="edit('${d._id}','${d.name}','${d.roll}','${d.branch}')">E</button>
            <button onclick="del('${d._id}')">D</button>
            </li>`;
        });
    }

    window.getData = function() {
        load();
    };

    window.del = async function(idVal) {
        await fetch(`${API}/delete/${idVal}`, { method: "DELETE" });
        load();
    };

    window.edit = function(i, n, r, b) {
        id.value = i;
        name.value = n;
        roll.value = r;
        branch.value = b;
    };
});