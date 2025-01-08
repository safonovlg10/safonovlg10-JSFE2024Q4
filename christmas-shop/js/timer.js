export function Timer(){
    const self = this;
    const currentYear = new Date().getFullYear();
    const newYear = new Date(Date.UTC(2025, 0, 1, 0, 0, 0));//`1 Jan ${currentYear + 1} 00:00:00`

    self.countDownTime = function(){
        const toDayDate = Date.now()
        const gap = newYear - toDayDate;
        let d = Math.floor(gap / 1000 / 60 / 60 / 24);
        let h = Math.floor((gap / 1000 / 60 / 60) % 24);
        let m = Math.floor((gap / 1000 / 60) % 60);
        let s = Math.floor((gap / 1000) % 60);
        
        return {d,h,m,s};

    }
}