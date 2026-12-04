(function(){
  var ENDPOINT='https://korea-kca.com/home/customer/consult_ok.php';
  var COURSES={'871':'파크골프지도사 1급','892':'파크골프심판 1급','inst':'파크골프강사 1급'};
  window.KPG_COURSES=COURSES;
  window.kpgSubmitJoin=function(form,courseKey,onDone){
    var err=form.querySelector('.err'),btn=form.querySelector('[type=submit]');
    function fail(m,el){err.textContent=m;if(el)el.focus();return false}
    var name=form.name_.value.trim(),t2=form.tel2.value.trim(),t3=form.tel3.value.trim(),time=form.time.value;
    if(!courseKey||!COURSES[courseKey])return fail('희망 과정을 선택해 주세요.');
    if(name.length<2)return fail('이름을 입력해 주세요.',form.name_);
    if(!/^[0-9]{3,4}$/.test(t2))return fail('휴대폰 번호 가운데 자리를 확인해 주세요.',form.tel2);
    if(!/^[0-9]{4}$/.test(t3))return fail('휴대폰 번호 끝자리를 확인해 주세요.',form.tel3);
    if(!time)return fail('통화 가능한 시간을 선택해 주세요.',form.time);
    if(!form.agree.checked)return fail('개인정보 수집·이용에 동의해 주세요.',form.agree);
    err.textContent='';btn.disabled=true;btn.textContent='가입 신청 중...';
    var fd=new FormData();
    fd.append('organ_type','');fd.append('mem_id','');
    fd.append('grade',COURSES[courseKey]+' / 한국파크골프협회 홈페이지 회원가입');
    fd.append('txtName',name);fd.append('slctTel1',form.tel1.value);fd.append('txtTel2',t2);fd.append('txtTel3',t3);
    fd.append('chkTime',time);fd.append('chkAgree','on');
    fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:fd}).then(function(){onDone({name:name,course:COURSES[courseKey]})})
    .catch(function(){btn.disabled=false;btn.textContent='회원가입 신청';fail('네트워크 오류로 신청되지 않았습니다. 다시 시도하시거나 02-6462-3711로 연락해 주세요.')});
    return false;
  };
})();
