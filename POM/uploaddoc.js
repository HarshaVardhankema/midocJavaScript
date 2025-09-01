class UploadDocuments{

    constructor(page){

        this.page = page;
        this.skip = page.locator("#skipButton").first();


}

async uploadfile(){

    await this.skip.click({timeout:10000});

}

}

module.exports = UploadDocuments;