class Availability {
    constructor(page) {
        this.page = page;
        this.Addavailibity = page.getByRole('button', { name: 'Add availability' });
        this.clinic = page.locator('img[src="/assets/svgs/hospital-black.svg"]');
        this.video = page.locator('img[src="/assets/svgs/videocam.svg"]');
        this.savechanges = page.getByRole('button', { name: 'Save changes' });
        this.Durationofcalls = page.locator(".chakra-input.css-1gb6m6j").first();
        this.Rangeofcalls = page.locator('img[src="/assets/imgs/double-arrow.png"]').nth(1);
        this.durationofHours = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(10);

        this.Miniumnotice = page.locator(".chakra-input.css-huwrqk").first();
        this.Miniumofcalls = page.locator('img[src="/assets/imgs/double-arrow.png"]').nth(2);
        this.MiniumofHours = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(12);



        this.BeforeCallBuffer = page.locator(".chakra-input.css-1gb6m6j").nth(1);
        this.Beforeofcalls = page.locator('img[src="/assets/imgs/double-arrow.png"]').nth(3);
        this.BeforeofHours = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(14);


        this.AfterCallBuffer = page.locator(".chakra-input.css-huwrqk").nth(1);
        this.Afterofcalls = page.locator('img[src="/assets/imgs/double-arrow.png"]').nth(4);
        this.AfterofHours = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(16);

        this.limitfuture = page.locator(".chakra-switch__thumb.css-7roig").nth(3);
        this.upto = page.locator(".chakra-input.css-1mfmui2");
        this.limitrange = page.locator(".chakra-button.chakra-menu__menu-button.css-1237bhg").nth(5);
        this.limithours = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(18);

        this.saveslotsetup = page.locator(".chakra-button.css-dn6flb").nth(1);

        this.saturdayclinic = page.locator('.chakra-switch__thumb.css-7roig').nth(8);
        this.sundayclinic = page.locator('.chakra-switch__thumb.css-7roig').nth(9);

        this.saturdayvideo = page.locator('.chakra-switch__thumb.css-7roig').nth(15);
        this.sundayvideo = page.locator('.chakra-switch__thumb.css-7roig').nth(16);

        this.Availabilitysavebut = page.locator('.chakra-button.css-1a62wmt');





    }

    async Time() {
        await this.Addavailibity.click();
        await this.clinic.click();
        await this.video.click();
        await this.savechanges.click();
        await this.Durationofcalls.fill("20");
        await this.Rangeofcalls.click();
        await this.durationofHours.click();
        await this.Miniumnotice.fill("30");
        await this.Miniumofcalls.click();
        await this.MiniumofHours.click();
        await this.BeforeCallBuffer.fill("10");
        await this.Beforeofcalls.click();
        await this.BeforeofHours.click();
        await this.AfterCallBuffer.fill("15");
        await this.Afterofcalls.click();
        await this.AfterofHours.click();
        await this.limitfuture.check();
        await this.upto.fill("30");
        await this.limitrange.click();
        await this.limithours.click();
        await this.saveslotsetup.click();
        await this.saturdayclinic.check();
        await this.sundayclinic.check();
        await this.saturdayvideo.check();
        await this.sundayvideo.check();
        await this.Availabilitysavebut.click();



    }

}
module.exports = Availability;       