$(document).ready(function () {
    function calculateGST() {
        let amount = parseFloat($("#amount").val()) || 0;
        let gstRate = parseFloat($("#gst").val()) || 0;

        let gstAmount = (amount * gstRate) / 100;
        let total = amount + gstAmount;

        $("#actual").text(amount.toFixed(2));
        $("#gst-amount").text(gstAmount.toFixed(2));
        $("#total").text(total.toFixed(2));
    }

    // Calculate when amount or GST changes
    $("#amount, #gst").on("input change", calculateGST);

    // Reset button
    $("#reset").click(function () {
        $("#amount").val("");
        $("#gst").val("12");
        $("#actual").text("0.00");
        $("#gst-amount").text("0.00");
        $("#total").text("0.00");
    });
});
