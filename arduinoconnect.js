
let port, writer;

document.getElementById("connectLink").addEventListener("click", async () => {
    try {
        port = await navigator.serial.requestPort();
        await port.open({ baudRate: 9600 });
        writer = port.writable.getWriter();
        console.log("✅ เชื่อมต่อสำเร็จ");
    } catch (err) {
        console.error("❌ เชื่อมต่อไม่สำเร็จ:", err);
    }
});

async function sendData(text) {
    if (!writer) {
        console.error("ยังไม่เชื่อมต่อ");
        return;
    }
    const data = new TextEncoder().encode(text + "\n"); // ใส่ \n ให้ Arduino รู้ว่าจบ
    await writer.write(data);
    console.log("📤 ส่ง:", text);
}

document.getElementById("pose1001").addEventListener("click", () => sendData("1001\n"));
document.getElementById("pose1002").addEventListener("click", () => sendData("1002\n"));
document.getElementById("pose1003").addEventListener("click", () => sendData("1003\n"));
document.getElementById("pose1004").addEventListener("click", () => sendData("1004\n"));
document.getElementById("pose1005").addEventListener("click", () => sendData("1005\n"));
document.getElementById("pose1006").addEventListener("click", () => sendData("1006\n"));
document.getElementById("pose1007").addEventListener("click", () => sendData("1007\n"));
document.getElementById("pose1008").addEventListener("click", () => sendData("1008\n"));
document.getElementById("pose1009").addEventListener("click", () => sendData("1009\n"));


