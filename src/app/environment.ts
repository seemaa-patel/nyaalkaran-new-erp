const isLocal = true; // true = LOCAL, false = PRODUCTION

export const environment = {
  production: !isLocal,

  apiUrl: isLocal
    ? 'http://192.168.5.15:8081/hrms'
    : 'https://nyaalkaran.in:8443/hrms-module',
  httpapiUrl: isLocal
    ? 'http://192.168.5.15:8081/hrms'
    : 'https://nyaalkaran.in:8443/hrms-module',
  attendUrl: isLocal
    ? 'http://192.168.5.15:9099'
    : 'https://nyaalkaran.in:8443/hrms-module',

  httppostmodal: isLocal
    ? 'http://192.168.5.15:4191'
    : 'https://nyaalkaran.in:8443/production-module',
  httpqcaprurl: isLocal
    ? 'http://192.168.5.14:4193'
    : 'https://nyaalkaran.in:8443/qcmodule',
  httminesaprurl: isLocal
    ? 'http://192.168.5.14:9093'
    : 'https://nyaalkaran.in:8443/mining-module',

  httpfrqu: isLocal
    ? 'http://192.168.5.33:9095'
    : 'https://nyaalkaran.in:8443/freight-inquiry',
  httpsto: isLocal
    ? 'http://192.168.5.15:8067'
    : 'https://nyaalkaran.in:8443/store-module',
  httprd: isLocal
    ? 'http://192.168.5.4:8091'
    : 'https://nyaalkaran.in:8443/r-and-d-module',

  httpcourl: isLocal
    ? 'http://192.168.5.14:8055'
    : 'https://nyaalkaran.in:8443/compliance-module',
  httplog: isLocal
    ? 'http://192.168.5.8:8021'
    : 'https://nyaalkaran.in:8443/logistics-module',
  httpcrm: isLocal
    ? 'http://192.168.5.15:8093'
    : 'https://nyaalkaran.in:8443/crm-module-app',

  httpleave: isLocal
    ? 'http://192.168.0.109:4190/leaves'
    : 'https://nyaalkaran.in:8443/hrms-module/leaves',

  httpapiUrlKeyCloak: isLocal
    ? 'http://192.168.5.40:4195'
    : 'https://nyaalkaran.in:8443',

  httpuserDetails: isLocal
    ? 'http://192.168.5.126:4195/control-panel/api/keycloak/users/'
    : 'https://nyaalkaran.in:8443/control-panel/api/keycloak/users/',

  httpDepartment: isLocal
    ? 'http://192.168.5.40:4195/control-panel/api/keycloak/users-by-department?departmentName='
    : 'https://nyaalkaran.in:8443/control-panel/api/keycloak/users-by-department?departmentName=',

  httpuserGetPhoto: '',
  httpuserUploadPhoto: '',
};
