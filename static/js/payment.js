async function createPayment(bookingId, amount) {
    const response = await fetch(
        "https://lychou19.pythonanywhere.com/accounts/payments/",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + localStorage.getItem("access_token")
            },
            body: JSON.stringify({
                booking: bookingId,
                amount: amount,
                method: "ABA Pay",
                status: "PENDING"
            })
        }
    );

    const data = await response.json();
    return data.id; // payment ID
}
