class BookingSuccessful {

    constructor(page)

{

    this.page = page;
    this.continue = page.getByRole('button', { name: 'Continue' });


}
async BookingCompleted()

{
    await this.continue.click();
}
}

module.exports = BookingSuccessful;
