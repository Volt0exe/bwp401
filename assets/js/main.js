
document.addEventListener('DOMContentLoaded', function(){
  window.eventsData = [
    {id:1,title:"حفلة موسيقية تراثية - قلعة حلب",date:"2025-11-05",time:"19:30",category:"موسيقى",location:"قلعة حلب (ساحة الفعاليات)",venue_desc:"ساحة أمام بوابة القلعة",organizer:"مؤسسة الفنون الحلبية",price:"150k ل.س",img:"assets/img/event1_concert.jpg",long:"أمسية موسيقية تجمع فنانين و مطربين سوريين."},
    {id:2,title:"ماراثون حلب السنوي",date:"2025-10-30",time:"08:00",category:"رياضة",location:"شارع الحضارة",venue_desc:"انطلاق من بوابة الحديقة الكبرى",organizer:"نادي العدّائين",price:"مجاني (تسجيل مسبق)",img:"assets/img/event2_marathon.jpg",long:"فعالية رياضية عبارة عن سباق بطول خمسة كيلو متر او عشرة كيلو متر"},
    {id:3,title:"معرض الفنون المعاصرة",date:"2025-11-12",time:"10:00",category:"ثقافة",location:"مركز الفنون الحديث",venue_desc:"المركز الثقافي",organizer:"جمعية الفن المعاصر",price:"50 الف ليرة سورية",img:"assets/img/event3_exhibit.jpg",long:"معرض يضم لوحات وأعمال تركيبية لفنانين محليين، وورش عمل قصيرة خلال أيام المعرض."},
    {id:4,title:"ليلة السينما المستقلة",date:"2025-11-02",time:"18:00",category:"ثقافة",location:"سينما الغد",venue_desc:"السينما الوطنية في صلاح الدين",organizer:"مبادرة السينما المستقلة",price:"عشرة الاف ليرة سورية",img:"assets/img/event4_cinema.jpg",long:"عرض أفلام قصيرة مستقلة تليها جلسة نقاش مع المخرجين."},
    {id:5,title:"جمع التبرعات - لعيونك يا حلب",date:"2025-10-25",time:"17:00",category:"خيري",location:"محافظة حلب",venue_desc:"ساحة سعد الله الجابري",organizer:"حملة لعيونك يا حلب",price:"مفتوح للتبرعات",img:"assets/img/event5_fundraiser.jpg",long:"حملة تهدف لدعم مشاريع إعادة التأهيل المحلية، تشمل مزاد خيري وفقرات فنية وكشك معلومات للمشاريع."},
    {id:6,title:"ورشة الحِرف اليدوية ",date:"2025-11-08",time:"11:00",category:"عائلي",location:" الحديقة المركزية",venue_desc:"قسم الاطفال",organizer:"مركز الشباب",price:"عشرة الاف ليرة سورية",img:"assets/img/event6_workshop.jpg",long:"ورشة تفاعلية للعائلات لصناعة ألعاب وتحف بسيطة، مناسبة للأطفال من عمر 6 سنوات."},
{id:7,title:"سباق الدراجات ",date:"2025-11-20",time:"6:15",category:"رياضة",location:" حلب الجديدة",venue_desc:"طريق دارة عزة",organizer:"نادي اهلي حلب",price:"خمسين الف ليرة سورية",img:"assets/img/event7.jpg",long:"سباق على الدراجات الهوائية من حلب الجديدة وصولا الى مساكن هنانو"},

{id:8,title:"حملة مكافحة التسول ",date:"2025-11-03",time:"12:00",category:"خيري",location:" مدينة حلب",venue_desc:"",organizer:"محافظة حلب",price:"مجانا",img:"assets/img/event8.jpg",long:"حملة لمكافحة التسول في مدينة حلب و ريفها تنظمها المحافظة بالتعاون مع مديري الشؤون الاجتماعية و مديرية الامن الداخلي في حلب"},

{id:9,title:"جلسة حوارية ",date:"2025-12-08",time:"8:00",category:"ثقافة",location:"المركز الثقافي",venue_desc:"",organizer:"نقابة الاطباء",price:"مجانا",img:"assets/img/event9.jpg",long:"جلسة حوارية لمديرية الشؤون السياسية في حلب ونقابة الأطباء حول الواقع الصحي في المحافظة"},

{id:10,title:"جلسات توعوية حول لقاح شلل الاطفال ",date:"2025-11-22",time:"9:00",category:"عائلي",location:" المدارس",venue_desc:"جميع المدارس",organizer:"مديرية الصحة",price:"مجانا",img:"assets/img/event10.jpg",long:"جلسات توعوية موجهة للعائلات من اجل التوعية حول اهمية لثاح شلل الاطفال للاطفال حديثي الولادة"},


  ];

  function renderEvents(list){
    const container = document.getElementById('events-list');
    if(!container) return;
    container.innerHTML='';
    list.forEach(ev=>{
      const col = document.createElement('div');
      col.className='col-md-6 col-lg-4 mb-4';
      col.innerHTML = `
        <div class="card card-event h-100">
          <img src="${ev.img}" class="card-img-top small-thumb" alt="${ev.title}" loading="lazy">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${ev.title}</h5>
            <p class="event-meta">${ev.date} • ${ev.time} • ${ev.location}</p>
            <p class="card-text flex-grow-1">${ev.long.substring(0,120)}...</p>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="badge badge-cat">${ev.category}</span>
              <a href="event.html?id=${ev.id}" class="btn btn-outline-light btn-sm">التفاصيل</a>
            </div>
          </div>
        </div>`;
      container.appendChild(col);
    });
  }
  renderEvents(window.eventsData);

  document.querySelectorAll('.filter-btn').forEach(btn=> btn.addEventListener('click', function(){
    const cat = this.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach(b=> b.classList.remove('active'));
    this.classList.add('active');
    if(cat==='all') renderEvents(window.eventsData); else renderEvents(window.eventsData.filter(x=> x.category===cat));
  }));

  // Details rendering
  function getQueryParam(k){ const u = new URLSearchParams(location.search); return u.get(k); }
  const eventId = getQueryParam('id');
  if(eventId){
    const ev = window.eventsData.find(x=> String(x.id)===String(eventId));
    const holder = document.getElementById('event-detail');
    if(ev && holder){
      holder.innerHTML = `
        <h2>${ev.title}</h2>
        <p class="event-meta">${ev.date} • ${ev.time} • ${ev.location} • <strong>${ev.price}</strong></p>
        <img src="${ev.img}" class="img-fluid rounded mb-3" alt="${ev.title}">
        <p><strong>المنظم:</strong> ${ev.organizer}</p>
        <p>${ev.long}</p>
        <h5 class="mt-3">مكان الحدث</h5>
        <p>${ev.venue_desc}</p>
        <div class="mt-3">
          <a class="btn btn-primary btn-sm me-2" href="#">أضف للتقويم</a>
          <button class="btn btn-outline-light btn-sm" id="shareBtn">مشاركة</button>
        </div>
      `;
      const related = document.getElementById('related-events');
      if(related){
        const rel = window.eventsData.filter(x=> x.category===ev.category && x.id!==ev.id).slice(0,3);
        related.innerHTML = rel.map(r=> `<li>${r.title} — <small class="event-meta">${r.date}</small></li>`).join('');
      }
    }
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){ e.preventDefault();
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();
      const alertWrap = document.getElementById('contactAlert');
      if(!name || !email || !message){ alertWrap.innerHTML = `<div class="alert alert-danger">الرجاء ملء جميع الحقول.</div>`; return; }
      const re = /^\S+@\S+\.\S+$/;
      if(!re.test(email)){ alertWrap.innerHTML = `<div class="alert alert-danger">بريد إلكتروني غير صالح.</div>`; return; }
      alertWrap.innerHTML = `<div class="alert alert-success">تم الإرسال. شكرًا!</div>`;
      contactForm.reset();
    });
  }

  const shareBtn = document.getElementById('shareBtn');
  if(shareBtn) shareBtn.addEventListener('click', async ()=>{ try{ if(navigator.share) await navigator.share({title:document.title, text:'تفاصيل فعالية', url:location.href}); else alert('انسخ الرابط لمشاركته: '+location.href); } catch(e){} });
});
