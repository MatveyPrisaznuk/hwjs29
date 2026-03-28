function s(){let s=new Date("2027-02-21T00:00:00")-new Date;if(s<=0){document.getElementById("countdown").innerHTML=`
      <span class="countdown-text">\u{414}\u{435}\u{43D}\u{44C} \u{41D}\u{430}\u{440}\u{43E}\u{434}\u{436}\u{435}\u{43D}\u{43D}\u{44F}</span>
      <div>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">\u{434}\u{43D}\u{456}\u{432}</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">\u{433}\u{43E}\u{434}\u{438}\u{43D}</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">\u{445}\u{432}\u{438}\u{43B}\u{438}\u{43D}</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">\u{441}\u{435}\u{43A}\u{443}\u{43D}\u{434}</span>
        </span>
      </div>
    `;return}let a=Math.floor(s/864e5),n=Math.floor(s%864e5/36e5),u=Math.floor(s%36e5/6e4),e=Math.floor(s%6e4/1e3);document.getElementById("countdown").innerHTML=`
    <span class="countdown-text">\u{414}\u{435}\u{43D}\u{44C} \u{41D}\u{430}\u{440}\u{43E}\u{434}\u{436}\u{435}\u{43D}\u{43D}\u{44F}</span>
    <div>
      <span class="time-block">
        <span class="time-number">${a.toString().padStart(2,"0")}</span>
        <span class="time-label">\u{434}\u{43D}\u{456}\u{432}</span>
      </span>
      <span class="time-block">
        <span class="time-number">${n.toString().padStart(2,"0")}</span>
        <span class="time-label">\u{433}\u{43E}\u{434}\u{438}\u{43D}</span>
      </span>
      <span class="time-block">
        <span class="time-number">${u.toString().padStart(2,"0")}</span>
        <span class="time-label">\u{445}\u{432}\u{438}\u{43B}\u{438}\u{43D}</span>
      </span>
      <span class="time-block">
        <span class="time-number">${e.toString().padStart(2,"0")}</span>
        <span class="time-label">\u{441}\u{435}\u{43A}\u{443}\u{43D}\u{434}</span>
      </span>
    </div>
  `}s(),setInterval(s,1e3);
//# sourceMappingURL=hwjs29.ef1f479c.js.map
