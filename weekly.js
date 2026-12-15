const weekDays=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
function weekData(c){return Array.from({length:7},(_,d)=>Array.from({length:4},(_,r)=>{let x=c.weekly?.[d]?.[r]||{};return {time:String(x.time||''),name:String(x.name||''),note:String(x.note||''),end:String(x.end||'')}}))}
function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function renderWeekly(c){let root=$('weekly'),data=weekData(c);root.replaceChildren();let layout=el('div','week-layout'),left=el('div','week-left'),header=el('h2','week-header','Lịch Hoạt Động Thanh Vân'),scroll=el('div','week-scroll'),grid=el('div','week-grid'),side=el('aside','week-side'),title=el('h3','','Ghi Chú Hoạt Động'),art=el('div','week-moon'),detail=el('div','week-detail','Chọn một ô hoạt động để xem ghi chú.'),buttons=[];detail.setAttribute('aria-live','polite');side.append(title,art,detail);weekDays.forEach((d,i)=>{let h=el('div','week-day',d);h.dataset.day=i;grid.append(h)});function choose(b,d,r){buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let x=data[d][r];detail.replaceChildren(el('h3','',x.name||'Chưa có hoạt động'),el('p','',weekDays[d]+' · '+(x.time||'Chưa có giờ')),el('p','',x.note||'Chưa có ghi chú.'));}for(let r=0;r<4;r++){if(r===2){let tea=el('div','week-tea');tea.append(el('span','','21:00'),el('strong','','Mỗi ngày: Về bang uống trà'));grid.append(tea)}for(let d=0;d<7;d++){let x=data[d][r],b=el('button','week-slot');b.type='button';b.dataset.day=d;b.dataset.row=r;b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',weekDays[d]+', '+(x.name||'Hoạt động '+(r+1)));b.append(el('span','week-time',(x.time||'--:--')),el('span','week-name',x.name||'—'));b.onclick=()=>choose(b,d,r);buttons.push(b);grid.append(b)}}scroll.append(grid);let boss=el('div','week-boss'),label=el('strong','','Lịch đấm Boss');boss.append(label,el('span','',c.boss||'Chưa cập nhật'));left.append(header,scroll,boss);layout.append(left,side);root.append(layout);startWeekClock(root)}
function renderWeeklyEditor(c){c.weekly=weekData(c);let root=$('weeklyEditor');root.replaceChildren();weekDays.forEach((day,d)=>{let box=el('details','week-edit-day');box.append(el('summary','',day));c.weekly[d].forEach((x,r)=>{let group=el('div','week-edit-slot');group.append(el('strong','','Hoạt động '+(r+1)));for(let [k,label] of [['time','Giờ bắt đầu (HH:MM)'],['name','Tên hoạt động'],['note','Ghi chú riêng']]){let l=el('label','',label),i=el(k==='note'?'textarea':'input');if(k==='time')i.placeholder='20:00 hoặc 20:00 – 21:00';i.value=x[k];i.oninput=()=>x[k]=i.value;l.append(i);group.append(l)}box.append(group)});root.append(box)})}

// Highlight only the current weekday in Vietnam.
function vnDay(date=new Date()){
 const day=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',weekday:'short'}).format(date);
 return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(day);
}
let weekTimer,weekTick;
function startWeekClock(root){
 clearInterval(weekTimer);
 if(weekTick)document.removeEventListener('visibilitychange',weekTick);
 weekTick=function(){const day=vnDay();root.querySelectorAll('.week-day,.week-slot').forEach(e=>{const active=+e.dataset.day===day;e.classList.toggle('week-today',active);if(e.classList.contains('week-day')){if(active)e.setAttribute('aria-current','date');else e.removeAttribute('aria-current')}})};
 weekTick();weekTimer=setInterval(weekTick,1000);document.addEventListener('visibilitychange',weekTick);
}
