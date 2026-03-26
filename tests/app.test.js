function calculatePercentage(score, total) {
    return (score / total) * 100;
}

function getResult(percent) {
    return percent >= 50 ? "Pass" : "Fail";
}

module.exports = { calculatePercentage, getResult };

test("percentage calculation", () => {
    expect(calculatePercentage(4, 5)).toBe(80);
});

test("pass test", () => {
    expect(getResult(70)).toBe("Pass");
});

test("fail test", () => {
    expect(getResult(30)).toBe("Fail");
});