export const mspProfile = {
   name: 'Sai Solutions',
   username: 'Kiran Rao',
   code: 'TW-00030',
   email: 'admin@thewify.demo',
   role: 'MSP'
};
export const clientProfile = {
   name: 'Bluewave Hospitality',
   username: 'Bluewave Manager',
   code: 'CL-00124',
   email: 'manager@bluewave.demo',
   role: 'CLIENT'
};
const locations = [
 {
    id:'LOC-01',
    name:'Central Business Hotel',
    city:'Hyderabad',
    address:'Road No. 1, Banjara Hills',
    routers:2,
    status:'Active',
    guests:428
  },
 {
    id:'LOC-02',
    name:'Bluewave Convention Centre',
    city:'Hyderabad',
    address:'HITEC City',
    routers:2,
    status:'Active',
    guests:316
  },
 {
    id:'LOC-03',
    name:'Lakeside Suites',
    city:'Vijayawada',
    address:'Benz Circle',
    routers:1,
    status:'Active',
    guests:184
  },
 {
    id:'LOC-04',
    name:'Airport Lounge',
    city:'Hyderabad',
    address:'RGIA Terminal',
    routers:1,
    status:'Attention',
    guests:92
  },
 {
    id:'LOC-05',
    name:'City Café',
    city:'Rajahmundry',
    address:'Danavaipeta',
    routers:1,
    status:'Active',
    guests:146
  },
 {
    id:'LOC-06',
    name:'Training Campus',
    city:'Guntur',
    address:'Arundelpet',
    routers:1,
    status:'Active',
    guests:203
  }
];
const routers = [
 {
    id:'RTR-001',
    name:'BW-HYD-GW-01',
    ip:'192.0.2.10',
    location:'Central Business Hotel',
    model:'MikroTik',
    status:'Online',
    uptime:'18d 04h',
    clients:42
  },
 {
    id:'RTR-002',
    name:'BW-HYD-AP-02',
    ip:'192.0.2.11',
    location:'Central Business Hotel',
    model:'Ubiquiti',
    status:'Online',
    uptime:'9d 12h',
    clients:28
  },
 {
    id:'RTR-003',
    name:'BW-CONV-GW-01',
    ip:'192.0.2.20',
    location:'Bluewave Convention Centre',
    model:'MikroTik',
    status:'Online',
    uptime:'31d 02h',
    clients:63
  },
 {
    id:'RTR-004',
    name:'BW-CONV-AP-02',
    ip:'192.0.2.21',
    location:'Bluewave Convention Centre',
    model:'TP-Link',
    status:'Degraded',
    uptime:'6d 08h',
    clients:19
  },
 {
    id:'RTR-005',
    name:'BW-LAKE-GW-01',
    ip:'192.0.2.30',
    location:'Lakeside Suites',
    model:'MikroTik',
    status:'Online',
    uptime:'12d 17h',
    clients:31
  },
 {
    id:'RTR-006',
    name:'BW-AIR-AP-01',
    ip:'192.0.2.40',
    location:'Airport Lounge',
    model:'Ubiquiti',
    status:'Offline',
    uptime:'—',
    clients:0
  },
 {
    id:'RTR-007',
    name:'BW-CAFE-GW-01',
    ip:'192.0.2.50',
    location:'City Café',
    model:'MikroTik',
    status:'Online',
    uptime:'22d 01h',
    clients:14
  },
 {
    id:'RTR-008',
    name:'BW-CAMPUS-GW-01',
    ip:'192.0.2.60',
    location:'Training Campus',
    model:'MikroTik',
    status:'Online',
    uptime:'7d 19h',
    clients:37
  }
];
const plans = [
 {
    id:'PLN-01',
    name:'Guest Basic',
    type:'Time based',
    duration:'2 hours',
    speed:'5 Mbps',
    data:'1 GB',
    users:1,
    price:'₹49',
    status:'Active'
  },
 {
    id:'PLN-02',
    name:'Guest Plus',
    type:'Data based',
    duration:'1 day',
    speed:'20 Mbps',
    data:'5 GB',
    users:2,
    price:'₹99',
    status:'Active'
  },
 {
    id:'PLN-03',
    name:'Business Premium',
    type:'Unlimited',
    duration:'30 days',
    speed:'100 Mbps',
    data:'Unlimited',
    users:10,
    price:'₹1,499',
    status:'Active'
  },
 {
    id:'PLN-04',
    name:'Event Pass',
    type:'Time based',
    duration:'8 hours',
    speed:'10 Mbps',
    data:'3 GB',
    users:1,
    price:'₹79',
    status:'Inactive'
  }
];
const guests = [
 {
    id:'GST-1001',
    name:'Aarav Sharma',
    email:'aarav@example.demo',
    location:'Central Business Hotel',
    plan:'Guest Plus',
    status:'Active',
    joined:'12 Dec 2026',
    usage:'1.4 GB'
  },
 {
    id:'GST-1002',
    name:'Diya Reddy',
    email:'diya@example.demo',
    location:'Bluewave Convention Centre',
    plan:'Guest Basic',
    status:'Active',
    joined:'12 Dec 2026',
    usage:'420 MB'
  },
 {
    id:'GST-1003',
    name:'Ishaan Rao',
    email:'ishaan@example.demo',
    location:'Lakeside Suites',
    plan:'Business Premium',
    status:'Expired',
    joined:'10 Dec 2026',
    usage:'4.8 GB'
  },
 {
    id:'GST-1004',
    name:'Ananya Das',
    email:'ananya@example.demo',
    location:'City Café',
    plan:'Guest Plus',
    status:'Active',
    joined:'11 Dec 2026',
    usage:'820 MB'
  },
 {
    id:'GST-1005',
    name:'Kabir Nair',
    email:'kabir@example.demo',
    location:'Training Campus',
    plan:'Guest Basic',
    status:'Disabled',
    joined:'09 Dec 2026',
    usage:'120 MB'
  },
 {
    id:'GST-1006',
    name:'Meera Iyer',
    email:'meera@example.demo',
    location:'Central Business Hotel',
    plan:'Guest Plus',
    status:'Active',
    joined:'12 Dec 2026',
    usage:'2.1 GB'
  }
];
const tickets = [
 {
    id:'TKT-2401',
    subject:'Wi-Fi speed is low in conference hall',
    category:'Network',
    priority:'High',
    status:'In progress',
    location:'Bluewave Convention Centre',
    created:'12 Dec 2026'
  },
 {
    id:'TKT-2398',
    subject:'Need additional guest vouchers',
    category:'Access',
    priority:'Medium',
    status:'Open',
    location:'Central Business Hotel',
    created:'11 Dec 2026'
  },
 {
    id:'TKT-2392',
    subject:'Portal logo update request',
    category:'Portal',
    priority:'Low',
    status:'Resolved',
    location:'City Café',
    created:'09 Dec 2026'
  },
 {
    id:'TKT-2387',
    subject:'Router connectivity interruption',
    category:'Network',
    priority:'High',
    status:'Open',
    location:'Airport Lounge',
    created:'08 Dec 2026'
  }
];
const sessions = [
 {
    id:'SES-701',
    guest:'Aarav Sharma',
    device:'iPhone 15',
    ip:'198.51.100.21',
    router:'BW-HYD-GW-01',
    location:'Central Business Hotel',
    duration:'01:42:18',
    usage:'640 MB',
    status:'Active'
  },
 {
    id:'SES-702',
    guest:'Diya Reddy',
    device:'MacBook Pro',
    ip:'198.51.100.22',
    router:'BW-CONV-GW-01',
    location:'Bluewave Convention Centre',
    duration:'00:48:12',
    usage:'310 MB',
    status:'Active'
  },
 {
    id:'SES-703',
    guest:'Meera Iyer',
    device:'Android device',
    ip:'198.51.100.23',
    router:'BW-HYD-AP-02',
    location:'Central Business Hotel',
    duration:'02:10:04',
    usage:'1.1 GB',
    status:'Active'
  },
 {
    id:'SES-704',
    guest:'Ishaan Rao',
    device:'Windows laptop',
    ip:'198.51.100.24',
    router:'BW-LAKE-GW-01',
    location:'Lakeside Suites',
    duration:'00:35:51',
    usage:'220 MB',
    status:'Ended'
  },
 {
    id:'SES-705',
    guest:'Ananya Das',
    device:'Samsung Galaxy S24',
    ip:'198.51.100.25',
    router:'BW-CITY-AP-01',
    location:'City Café',
    duration:'00:27:44',
    usage:'180 MB',
    status:'Active'
  },
 {
    id:'SES-706',
    guest:'Kabir Nair',
    device:'Windows laptop',
    ip:'198.51.100.26',
    router:'BW-TRAIN-GW-01',
    location:'Training Campus',
    duration:'01:05:29',
    usage:'520 MB',
    status:'Active'
  },
 {
    id:'SES-707',
    guest:'Riya Kapoor',
    device:'iPad Air',
    ip:'198.51.100.27',
    router:'BW-AIR-AP-01',
    location:'Airport Lounge',
    duration:'00:19:36',
    usage:'95 MB',
    status:'Active'
  },
 {
    id:'SES-708',
    guest:'Vikram Singh',
    device:'Android device',
    ip:'198.51.100.28',
    router:'BW-CONV-GW-01',
    location:'Bluewave Convention Centre',
    duration:'03:12:07',
    usage:'2.4 GB',
    status:'Ended'
  },
 {
    id:'SES-709',
    guest:'Sana Khan',
    device:'MacBook Air',
    ip:'198.51.100.29',
    router:'BW-HYD-GW-01',
    location:'Central Business Hotel',
    duration:'00:54:18',
    usage:'410 MB',
    status:'Ended'
  }
];
const vouchers = [
 {
    id:'VCH-8001',
    code:'BW7K-2P9Q',
    plan:'Guest Plus',
    created:'12 Dec 2026',
    expires:'13 Dec 2026',
    status:'Active'
  },
 {
    id:'VCH-8002',
    code:'BW4M-8R1T',
    plan:'Guest Basic',
    created:'12 Dec 2026',
    expires:'12 Dec 2026',
    status:'Active'
  },
 {
    id:'VCH-8003',
    code:'BW9A-3L6X',
    plan:'Event Pass',
    created:'08 Dec 2026',
    expires:'08 Dec 2026',
    status:'Expired'
  },
 {
    id:'VCH-8004',
    code:'BW2N-5D7C',
    plan:'Guest Plus',
    created:'07 Dec 2026',
    expires:'08 Dec 2026',
    status:'Disabled'
  }
];
const clients = [
  {
    id:'CL-00124',
    name:'Bluewave Hospitality',
    contact:'Raghav Menon',
    email:'admin@bluewave.demo',
    tier:'Enterprise',
    locations:6,
    routers:8,
    status:'Active',
    joined:'14 Aug 2026'
  }
];
const activity = [
 {
    title:'Voucher batch generated',
    detail:'50 Guest Plus vouchers · Central Business Hotel',
    time:'12 Dec · 02:14 PM',
    kind:'success'
  },
 {
    title:'Router connection restored',
    detail:'BW-CONV-AP-02 · Bluewave Convention Centre',
    time:'12 Dec · 01:42 PM',
    kind:'warning'
  },
 {
    title:'Support ticket updated',
    detail:'TKT-2401 moved to In progress',
    time:'12 Dec · 11:26 AM',
    kind:'info'
  },
 {
    title:'New guest connected',
    detail:'Aarav Sharma · Central Business Hotel',
    time:'12 Dec · 10:58 AM',
    kind:'success'
  }
];
export const baseData = {
  locations,
  routers,
  plans,
  guests,
  tickets,
  sessions,
  vouchers,
  clients,
  activity,
 approvals:[
    {
      id:'APR-001',
      name:'Bluewave Hospitality',
      contact:'Raghav Menon',
      email:'admin@bluewave.demo',
      requested:'11 Dec 2026',
      status:'Pending'
    }
  ],
 tiers:[
    {
      id:'TIER-01',
      name:'Starter',
      clients:0,
      monthly:'₹2,499',
      status:'Active'
    },
    {
      id:'TIER-02',
      name:'Growth',
      clients:0,
      monthly:'₹6,999',
      status:'Active'
    },
    {
      id:'TIER-03',
      name:'Enterprise',
      clients:1,
      monthly:'₹14,999',
      status:'Active'
    }
  ],
 groups:[
    {
      id:'GRP-01',
      name:'Front Desk',
      members:12,
      description:'Reception and front-office staff'
    },
    {
      id:'GRP-02',
      name:'IT Administrators',
      members:4,
      description:'Network and system administrators'
    },
    {
      id:'GRP-03',
      name:'Guests',
      members:128,
      description:'Guest Wi-Fi users'
    }
  ],
 payments:[
    {
      id:'PAY-9001',
      client:'Bluewave Hospitality',
      invoice:'INV-2026-121',
      plan:'Business Premium',
      amount:'₹14,999',
      date:'01 Dec 2026',
      status:'Paid'
    },
    {
      id:'PAY-9002',
      client:'Bluewave Hospitality',
      invoice:'INV-2026-120',
      plan:'Business Premium',
      amount:'₹14,999',
      date:'01 Nov 2026',
      status:'Paid'
    },
    {
      id:'PAY-9003',
      client:'Bluewave Hospitality',
      invoice:'INV-2026-119',
      plan:'Business Premium',
      amount:'₹14,999',
      date:'01 Oct 2026',
      status:'Pending'
    }
  ],
 ads:[
    {
      id:'AD-01',
      name:'Bluewave Weekend Offer',
      placement:'Login page banner',
      impressions:4820,
      status:'Active'
    },
    {
      id:'AD-02',
      name:'City Café Combo Deal',
      placement:'Post-login page',
      impressions:2160,
      status:'Scheduled'
    }
  ],
 notifications:[
    {
      id:'NTF-01',
      title:'Router offline',
      message:'BW-AIR-AP-01 is not responding.',
      time:'12 Dec · 02:05 PM',
      status:'Unread',
      severity:'Critical'
    },
    {
      id:'NTF-02',
      title:'Ticket updated',
      message:'Ticket TKT-2401 is now in progress.',
      time:'12 Dec · 11:26 AM',
      status:'Unread',
      severity:'Info'
    },
    {
      id:'NTF-03',
      title:'Voucher threshold',
      message:'Voucher stock is below the configured threshold.',
      time:'11 Dec · 04:10 PM',
      status:'Read',
      severity:'Warning'
    }
  ],
 logs:[
    {
      id:'LOG-501',
      event:'Access-Accept',
      user:'aarav@example.demo',
      router:'BW-HYD-GW-01',
      ip:'198.51.100.21',
      time:'12 Dec 2026 14:12:08',
      status:'Success'
    },
    {
      id:'LOG-502',
      event:'Access-Accept',
      user:'diya@example.demo',
      router:'BW-CONV-GW-01',
      ip:'198.51.100.22',
      time:'12 Dec 2026 13:48:11',
      status:'Success'
    },
    {
      id:'LOG-503',
      event:'Access-Reject',
      user:'guest@example.demo',
      router:'BW-AIR-AP-01',
      ip:'198.51.100.23',
      time:'12 Dec 2026 12:31:45',
      status:'Rejected'
    }
  ],
 audit:[
    {
      id:'AUD-101',
      action:'Voucher batch generated',
      user:'Kiran Rao',
      module:'Access',
      time:'12 Dec 2026 14:14'
    },
    {
      id:'AUD-102',
      action:'Router configuration viewed',
      user:'Network Admin',
      module:'Network',
      time:'12 Dec 2026 13:52'
    },
    {
      id:'AUD-103',
      action:'Support ticket updated',
      user:'Support Agent',
      module:'Support',
      time:'12 Dec 2026 11:26'
    }
  ]
};
export const moduleNav = [
 {
    name:'Dashboard',
    icon:'dashboard',
    items:[
      'Overview',
      'Approvals'
    ]
  },
 {
    name:'Clients',
    icon:'clients',
    items:[
      'All Clients',
      'Tiers',
      'Automation'
    ]
  },
 {
    name:'Network',
    icon:'network',
    items:[
      'Locations',
      'Routers'
    ]
  },
 {
    name:'Access',
    icon:'access',
    items:[
      'User Groups',
      'Permissions',
      'Plans',
      'Vouchers',
      'Payments'
    ]
  },
 {
    name:'Portal',
    icon:'portal',
    items:[
      'Portal Studio',
      'Templates',
      'Ads',
      'Ad Marketplace',
      'AI Ads',
      'Guest Feedback'
    ]
  },
 {
    name:'Monitoring',
    icon:'monitoring',
    items:[
      'Guests',
      'Analytics',
      'Sessions',
      'RADIUS Health',
      'RADIUS Logs',
      'Audit Logs'
    ]
  },
 {
    name:'Support',
    icon:'support',
    items:[
      'Tickets',
      'Communications',
      'Incidents',
      'Notifications',
      'Feature Management'
    ]
  },
 {
    name:'Settings',
    icon:'settings',
    items:[
      'Users',
      'General'
    ]
  }
];
export const clientNav = [
 {
    name:'Dashboard',
    icon:'dashboard',
    items:[
      'Overview'
    ]
  },
 {
    name:'Network',
    icon:'network',
    items:[
      'Locations',
      'Routers'
    ]
  },
 {
    name:'Access',
    icon:'access',
    items:[
      'User Groups',
      'Plans',
      'Vouchers',
      'Payments'
    ]
  },
 {
    name:'Portal',
    icon:'portal',
    items:[
      'Portal Studio',
      'Templates',
      'Ads',
      'Guest Feedback'
    ]
  },
 {
    name:'Monitoring',
    icon:'monitoring',
    items:[
      'Guests',
      'Analytics',
      'Sessions',
      'RADIUS Health',
      'RADIUS Logs',
      'Audit Logs'
    ]
  },
 {
    name:'Support',
    icon:'support',
    items:[
      'Tickets',
      'Incidents',
      'Notifications'
    ]
  },
 {
    name:'Settings',
    icon:'settings',
    items:[
      'Users',
      'General',
    ]
  }
];
