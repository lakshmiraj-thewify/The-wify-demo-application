import React, { useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';

import { baseData, mspProfile, clientProfile, moduleNav, clientNav } from './data';


const clone = () => JSON.parse(JSON.stringify(baseData));

const submoduleIcons = {Users:'clients',General:'settings'};
const titles = { 'Overview':'Dashboard overview','Approvals':'Client approvals','All Clients':'All clients','Tiers':'Client tiers','Automation':'Onboarding automation','Locations':'Locations','Routers':'Routers','User Groups':'User groups','Permissions':'Client permissions','Plans':'Plans','Vouchers':'Vouchers','Payments':'Payments & invoices','Portal Studio':'Portal studio','Templates':'Portal templates','Ads':'Advertisements','Ad Marketplace':'Ad marketplace','AI Ads':'AI ads studio','Guest Feedback':'Guest feedback','Authentication Types':'Authentication types','Guests':'Guests','Analytics':'Analytics','Sessions':'Active sessions','RADIUS Health':'RADIUS health','RADIUS Logs':'RADIUS logs','Audit Logs':'Audit logs','Tickets':'Support tickets','Communications':'Communications','Incidents':'Incidents','Notifications':'Notifications','Feature Management':'Feature management','Users':'Users & roles','Organisations':'Organisation details','Branding':'Branding','Profile':'My profile','Security':'Security','Integrations':'Integrations'};

const descriptions = {
 'Overview':'A consolidated view of guest activity, usage, clients and network health.', 'Approvals':'Review and decide on client onboarding requests.', 'All Clients':'Manage the client organisations linked to this MSP.', 'Tiers':'Create service tiers and assign them to client accounts.', 'Automation':'Review the sample MSP onboarding workflow.', 'Locations':'View and manage Wi-Fi service locations.', 'Routers':'Manage routers deployed across your locations.', 'User Groups':'Organise staff and guest users into manageable groups.', 'Permissions':'Configure which features are available to the client.', 'Plans':'Create access plans with speed, duration, data and pricing limits.', 'Vouchers':'Generate and manage prepaid guest access vouchers.', 'Payments':'Review sample invoices and transaction history.', 'Portal Studio':'Preview and customise the guest captive portal.', 'Templates':'Manage reusable captive portal templates.', 'Ads':'Manage promotional content shown on the guest portal.', 'Ad Marketplace':'Review sample advertising placements and campaigns.', 'AI Ads':'Preview a sample AI-generated advertising concept.', 'Guest Feedback':'Review feedback submitted by Wi-Fi guests.', 'Authentication Types':'Configure the sample sign-in methods offered on the portal.', 'Guests':'Review registered and visiting Wi-Fi guests.', 'Analytics':'Explore sample guest, session and data usage analytics.', 'Sessions':'Monitor current and recently ended guest sessions.', 'RADIUS Health':'Review the health status of routers and network devices.', 'RADIUS Logs':'Inspect sample RADIUS authentication events.', 'Audit Logs':'Review important actions performed in the console.', 'Tickets':'Track support requests raised by the client.', 'Communications':'Preview communication templates; delivery is disabled in demo mode.', 'Incidents':'Review sample network and service incidents.', 'Notifications':'View and manage important alerts.', 'Feature Management':'Control which alert features are visible to the client.', 'Users':'View demo users and their assigned roles.', 'Organisations':'Review organisation information.', 'Branding':'Preview organisation branding settings.', 'Profile':'Review the signed-in demo profile.', 'Security':'Review security options. Changes are simulated.', 'Integrations':'Review integration connection states. No external services are called.'
};

const money = '₹';
const demoCredentials = {
 MSP:{username:'demoadmin',password:'demoadmin'},
 CLIENT:{username:'democlient',password:'democlient'}
};
const portalColours = [
 {name:'Blue',value:'#2563eb'},
 {name:'Indigo',value:'#4f46e5'},
 {name:'Teal',value:'#0f766e'},
 {name:'Emerald',value:'#047857'},
 {name:'Berry',value:'#9d174d'},
 {name:'Slate',value:'#334155'}
];

function contrastText(hex) {
 const channels = hex.slice(1).match(/.{2}/g).map(channel => {
  const value = parseInt(channel,16)/255;
  return value <= 0.04045 ? value/12.92 : ((value+0.055)/1.055)**2.4;
 });
 const luminance = channels[0]*0.2126 + channels[1]*0.7152 + channels[2]*0.0722;
 return luminance > 0.179 ? '#000000' : '#ffffff';
}

function Icon({name}) {
const paths = {
 dashboard:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 layers:<><path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/></>,
 clients:<><path d="M16 20v-1.7a3.3 3.3 0 0 0-3.3-3.3H7.3A3.3 3.3 0 0 0 4 18.3V20"/><circle cx="10" cy="7" r="3"/><path d="M17 11a3 3 0 0 0 0-6M20 20v-1.5a3.1 3.1 0 0 0-2.2-3"/></>,
 network:<><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></>,
 access:<><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m8 9 4 2.3L16 9M12 11.3V17"/></>,
 portal:<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-10Z"/><path d="M8 21h8M12 18v3"/></>,
 monitoring:<><path d="M3 12a9 9 0 0 1 18 0"/><path d="M5 12v4M19 12v4M5 16h3M16 16h3M12 12l4-4"/></>,
 support:<><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9h.01M15 9h.01"/></>,
 notifications:<><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></>,
 settings:<><path d="m12 3 1 2.2 2.3.8 2.2-1 1.5 1.5-1 2.2.8 2.3L21 12l-2.2 1-.8 2.3 1 2.2-1.5 1.5-2.2-1-2.3.8L12 21l-1-2.2-2.3-.8-2.2 1L5 17.5l1-2.2-.8-2.3L3 12l2.2-1 .8-2.3-1-2.2L6.5 5l2.2 1 2.3-.8L12 3Z"/><circle cx="12" cy="12" r="3"/></>
};
return <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]||paths.dashboard}</svg></span>;
}
function WifiMark({small=false}) {
return <span className={`brand-mark${small?' small':''}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9a14 14 0 0 1 18 0"/><path d="M6.5 12.5a9 9 0 0 1 11 0"/><path d="M10 16a4 4 0 0 1 4 0"/><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"/></svg></span>;
}
function LoginGlyph({type}) {
const content=type==='mail'
 ? <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>
 : type==='lock'
  ? <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>
  : <><path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"/><circle cx="12" cy="12" r="2.5"/></>;
return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{content}</svg>;
}
function Badge({children, tone}) { const t = tone || (['Online','Active','Paid','Success','Resolved','Read','Healthy'].includes(children) ? 'green' : ['Offline','Critical','Rejected','Expired','High'].includes(children) ? 'red' : ['Degraded','Pending','In progress','Warning','Scheduled','Open','Unread'].includes(children) ? 'amber' : 'blue');
 return <span className={`badge ${t}`}>{children}</span>;
 }
function Metric({label,value,sub,icon,change}) { return <div className="metric">
<div className="metric-top">
<span>{label}</span>
<span className="metric-icon">{icon}</span>
</div>
<div className="metric-value">{value}</div>
<div className="metric-sub">{sub}<span>{change||''}</span>
</div>
</div>;
 }
function UsersOverview({onNotify}) {
 const [query,setQuery]=useState('');
 const users=[
  {id:1,name:'Aarav Mehta',email:'aarav.mehta@thewify.com',role:'Client Admin',org:'101',location:'Downtown Branch',status:'Active',actions:['Edit','Deactivate','Delete']},
  {id:2,name:'Meera Nair',email:'meera.nair@thewify.com',role:'Location Manager',org:'101',location:'Kochi Hub',status:'Active',actions:['Edit','Deactivate']},
  {id:3,name:'Rohan Kapoor',email:'rohan.kapoor@thewify.com',role:'Support Agent',org:'101',location:'Central Plaza',status:'Active',actions:['Edit','Deactivate']},
  {id:4,name:'Ananya Das',email:'ananya.das@thewify.com',role:'Analyst',org:'101',location:'Riverside Cafe',status:'Active',actions:['Edit','Deactivate']},
  {id:5,name:'Vikram Singh',email:'vikram.singh@thewify.com',role:'Location Manager',org:'101',location:'Airport Lounge',status:'Active',actions:['Edit','Deactivate','Delete']}
 ];
 const visible=users.filter(user=>[user.name,user.email,user.role,user.org,user.location].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="users-overview">
  <div className="users-title-row">
   <div><h2>Users</h2><p>Manage admins and location access.</p></div>
   <button className="primary users-add" onClick={()=>onNotify('Add User is simulated in this demo.')}>＋ Add User</button>
  </div>
  <div className="users-table panel">
   <div className="users-toolbar">
    <label className="users-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by name, email, or role..." aria-label="Search users"/></label>
    <span>{visible.length} of {users.length}</span>
   </div>
   <div className="users-table-scroll">
    <table>
     <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Org</th><th>Location</th><th>Status</th><th className="users-actions-heading">Actions</th></tr></thead>
     <tbody>{visible.map(user=><tr key={user.id}>
      <td>{user.name}</td><td className="users-email">{user.email}</td><td>{user.role}</td><td>{user.org}</td><td>{user.location}</td><td><Badge tone="green">{user.status}</Badge></td>
      <td className="users-actions">{user.actions.map(action=><button key={action} className={`user-action ${action.toLowerCase()}`} onClick={()=>onNotify(`${action} ${user.name} is simulated in this demo.`)}><Icon name={action==='Delete'?'support':action==='Deactivate'?'settings':'clients'}/>{action}</button>)}</td>
     </tr>)}</tbody>
    </table>
    {!visible.length&&<div className="users-empty">No users match your search.</div>}
   </div>
  </div>
 </section>;
}
function GeneralSettingsOverview({onNotify}) {
 const [activeTab,setActiveTab]=useState('Profile');
 const tabs=[
  ['Profile','clients'],['Branding','portal'],['Security','settings'],['Notifications','monitoring'],
  ['Payment','access'],['Templates','layers'],['Integrations','network']
 ];
 const [profile,setProfile]=useState({brand:'Sai Software Solutions',location:'Downtown Branch',admin:'Kiran Rao',email:'kiran.rao@bluewave.demo',support:'kiran.rao@bluewave.demo',venue:'Generic / Other — Free WiFi'});
 const [branding,setBranding]=useState({primary:'#2563eb',accent:'#10b981',secondary:'#000000',sidebar:'#000000',favicon:'https://cdn.thewify.com/demo/favicon.png',darkLogo:'https://cdn.thewify.com/demo/admin-logo-dark.png',support:'https://help.bluewave.demo',mode:'Default'});
 const [security,setSecurity]=useState({current:'',next:'',confirm:'',twoFactor:false,idle:'1440'});
 const [securityVisible,setSecurityVisible]=useState({});
 const [payment,setPayment]=useState({gateway:'None',currency:'INR'});
 const [templateView,setTemplateView]=useState(false);
 const [templateTab,setTemplateTab]=useState('SMS Templates');
 const [integrationView,setIntegrationView]=useState(false);
 const [integrationProvider,setIntegrationProvider]=useState('Payment Gateway');
 const update=(key,value)=>setProfile(current=>({...current,[key]:value}));
 const updateBranding=(key,value)=>setBranding(current=>({...current,[key]:value}));
 const updateSecurity=(key,value)=>setSecurity(current=>({...current,[key]:value}));
 const updatePayment=(key,value)=>setPayment(current=>({...current,[key]:value}));
 const save=()=>onNotify(`${activeTab} settings saved locally for this demo session.`);
 const panelCopy={
  Branding:['Admin Branding','Customize the brand identity shown across your workspace.','Logo, colors, and workspace identity are managed locally in this demo.'],
  Security:['Security & Access','Review account security controls and access policies.','Password policy, session controls, and sign-in protection are ready to configure.'],
  Notifications:['Notification Preferences','Choose which workspace events should notify administrators.','Email alerts, service incidents, and guest activity notifications can be configured here.'],
  Payment:['Payment Settings','Manage payment preferences for your workspace.','Currency, invoice details, and payment gateway preferences are available in this demo.'],
  Templates:['Portal Templates','Manage reusable guest portal templates.','Create consistent captive portal experiences for each location.'],
  Integrations:['Integrations','Connect the services used by your workspace.','RADIUS, payment, email, SMS, and analytics integrations are shown as local demo settings.']
 };
 return <section className="settings-overview">
  <div className="settings-title-row">
   <div className="settings-heading"><span className="settings-heading-icon"><Icon name="settings"/></span><div><h2>Settings</h2><p>Manage your profile, security, notifications, and integrations.</p></div></div>
   <div className="settings-admin"><span className="settings-admin-icon"><Icon name="clients"/></span><div><b>Kiran Rao</b><small>kiran.rao@bluewave.demo</small></div><Badge>Client Admin</Badge></div>
  </div>
  <nav className="settings-tabs" aria-label="Settings sections">{tabs.map(([tab,icon])=><button key={tab} className={activeTab===tab?'active':''} onClick={()=>setActiveTab(tab)}><Icon name={icon}/>{tab}</button>)}</nav>
  {activeTab==='Profile'?<div className="settings-profile-layout">
   <section className="settings-card profile-form-card">
    <div className="settings-card-heading"><span><Icon name="portal"/></span><div><h3>Brand &amp; Profile</h3><p>Update venue details and admin contact info.</p></div></div>
    <div className="settings-form-grid">
     <label>Brand Name<input value={profile.brand} onChange={event=>update('brand',event.target.value)}/></label>
     <label>Location Name<input value={profile.location} onChange={event=>update('location',event.target.value)}/></label>
     <label>Admin Name<input value={profile.admin} onChange={event=>update('admin',event.target.value)}/></label>
     <label>Admin Email<input value={profile.email} onChange={event=>update('email',event.target.value)}/></label>
     <label className="full">Support Email<input value={profile.support} onChange={event=>update('support',event.target.value)}/></label>
     <label>Admin Brand Name<input value={profile.brand} onChange={event=>update('brand',event.target.value)}/></label>
     <label className="full">Venue Type <small>(controls captive-portal titles &amp; top badge)</small><select value={profile.venue} onChange={event=>update('venue',event.target.value)}><option>Generic / Other — Free WiFi</option><option>Hotel</option><option>Restaurant</option><option>Retail</option></select><small>Titles for this type: Free Access · Fast Speeds · Secure · Easy &amp; Instant</small></label>
     <label>Venue Logo <small>(captive portal header)</small><div className="settings-upload"><input placeholder="https://.../logo.png or upload →"/><button onClick={()=>onNotify('Logo upload is simulated in this demo.')}>↥ Upload</button></div></label>
     <label>Admin Logo <small>(admin sidebar/header)</small><div className="settings-upload"><input placeholder="https://cdn.thewify.com/..."/><button onClick={()=>onNotify('Logo upload is simulated in this demo.')}>↥ Upload</button></div></label>
     <label className="full">Captive Portal Background Image<div className="settings-upload"><input placeholder="https://.../background.jpg or upload →"/><button onClick={()=>onNotify('Background upload is simulated in this demo.')}>↥ Upload</button></div><small>Shown full-screen behind the captive portal cards. Recommended 1920×1080, under 5 MB.</small></label>
    </div>
    <button className="primary settings-save" onClick={save}><Icon name="portal"/>Save Profile</button>
   </section>
   <div className="settings-summary-grid"><section className="settings-card"><h3>Profile Summary</h3><dl><dt>Account #</dt><dd>TW-00101</dd><dt>Brand</dt><dd>{profile.brand}</dd><dt>Admin</dt><dd>{profile.admin}</dd><dt>Email</dt><dd>{profile.email}</dd><dt>Support</dt><dd>{profile.support}</dd></dl></section><section className="settings-card"><h3><Icon name="portal"/> Admin Branding Preview</h3><div className="branding-preview"><span><WifiMark small/></span><div><b>{profile.brand}</b><small>Admin portal branding</small></div></div></section></div>
  </div>:activeTab==='Branding'?<div className="branding-settings-layout">
   <section className="settings-card branding-colours-card"><div className="settings-card-heading"><span><Icon name="portal"/></span><div><h3>Theme Colours</h3><p>Drives the admin shell, focus rings, badges, and active sidebar items.</p></div></div><div className="branding-colour-grid">
    {['primary','accent','secondary','sidebar'].map((key,index)=><label key={key}>{key[0].toUpperCase()+key.slice(1)} {index>1&&<small>OPTIONAL</small>}<div className="branding-colour-input"><input type="color" value={branding[key]} onChange={event=>updateBranding(key,event.target.value)}/><input value={branding[key]} onChange={event=>updateBranding(key,event.target.value)}/><button onClick={()=>updateBranding(key,index<2?(key==='primary'?'#2563eb':'#10b981'):'')}>Clear</button></div><small>{index===0?'Buttons, focus rings, primary actions.':index===1?'Secondary highlights and gradients.':index===2?'Optional. Headings / dark surfaces. Leave blank to inherit.':'Optional. Admin sidebar background. Leave blank for the platform default.'}</small></label>)}
   </div></section>
   <section className="settings-card branding-assets-card"><div className="settings-card-heading"><span><Icon name="portal"/></span><div><h3>Favicon &amp; Dark Logo</h3><p>Browser-tab icon and a dark-surface variant of your admin logo.</p></div></div><label>Favicon<div className="branding-upload"><input value={branding.favicon} onChange={event=>updateBranding('favicon',event.target.value)}/><button onClick={()=>onNotify('Favicon upload is simulated in this demo.')}>↥ Upload</button></div><small>Recommended 32×32 or 64×64 PNG/WebP. Shown in the browser tab when this workspace is active.</small></label><label>Admin Logo (Dark)<div className="branding-upload"><input value={branding.darkLogo} onChange={event=>updateBranding('darkLogo',event.target.value)}/><button onClick={()=>onNotify('Dark logo upload is simulated in this demo.')}>↥ Upload</button></div><div className="dark-logo-preview"><WifiMark small/><b>{profile.brand}</b></div><small>Optional. Used on dark surfaces in the admin shell.</small></label></section>
   <section className="settings-card branding-support-card"><div className="settings-card-heading"><span><Icon name="support"/></span><div><h3>Support &amp; Powered-by</h3><p>Tenant support link and the “Powered by TheWiFy” footer toggle.</p></div></div><label>Support Website<div className="branding-support-input"><Icon name="network"/><input value={branding.support} onChange={event=>updateBranding('support',event.target.value)}/></div><small>Optional. Surfaced via branding links for embeds and email shells.</small></label><h4><Icon name="portal"/> Branding Mode</h4><p className="branding-help">Controls how TheWiFy attribution renders across the admin shell, captive portal, and outbound emails.</p><div className="branding-modes">{[['Default','TheWiFy front-and-centre. Tenant logo optional. “Powered by TheWiFy” is always visible. Best for new tenants and free / starter plans.'],['Co-branded','Tenant brand primary, with a small “Connectivity powered by TheWiFy” footer. Best fit for most MSP customers and venues.'],['Full white-label','Hides every reference to TheWiFy across admin chrome, captive portal, and emails. Requires the white-label feature on your platform package.']].map(([mode,copy])=><label key={mode} className={branding.mode===mode?'selected':''}><input type="radio" name="branding-mode" checked={branding.mode===mode} onChange={()=>updateBranding('mode',mode)}/><span><b>{mode}</b>{mode!=='Default'&&<em>{mode==='Co-branded'?'RECOMMENDED':'ENTERPRISE'}</em>}<small>{copy}</small><small>Preview: {mode==='Default'?'TheWiFy Guest WiFi':mode==='Co-branded'?'Hotel Paradise WiFi · Connectivity powered by TheWiFy':'Hotel Paradise WiFi'}</small></span></label>)}</div><button className="primary settings-save" onClick={save}><Icon name="portal"/>Save Branding</button></section>
   <section className="settings-card branding-live-card"><h3>Live Preview</h3><div className="branding-live-preview" style={{background:branding.sidebar||'#111827'}}><div><WifiMark small/><b>{profile.brand}</b></div><div><button style={{background:branding.primary}}>Primary button</button><button style={{background:branding.accent}}>Accent</button></div></div><p>Save Branding to push these tokens to the live admin chrome.</p></section>
  </div>:activeTab==='Security'?<div className="security-settings-layout">
   <section className="settings-card security-password-card"><div className="settings-card-heading"><span><Icon name="settings"/></span><div><h3>Change Password</h3><p>Update your admin credentials.</p></div></div><div className="security-password-fields">{[['current','Current Password','Enter current password'],['next','New Password','Enter new password'],['confirm','Confirm New Password','Confirm new password']].map(([key,label,placeholder])=><label key={key}>{label}<div className="security-password-input"><input type={securityVisible[key]?'text':'password'} value={security[key]} onChange={event=>updateSecurity(key,event.target.value)} placeholder={placeholder}/><button type="button" className="security-password-eye" aria-label={`${securityVisible[key]?'Hide':'Show'} ${label.toLowerCase()}`} onClick={()=>setSecurityVisible(current=>({...current,[key]:!current[key]}))}><LoginGlyph type="eye"/></button></div></label>)}</div><button className="primary settings-save" onClick={()=>onNotify('Password update is simulated in this demo.')}><Icon name="settings"/>Update Password</button></section>
   <section className="settings-card security-access-card"><div className="settings-card-heading"><span><Icon name="settings"/></span><div><h3>Access Control</h3><p>Session timeouts and security toggles.</p></div></div><div className="security-two-factor"><div><b>Two-Factor Authentication</b><small>Add a second step to your login using an authenticator app.</small></div><button className="primary" onClick={()=>updateSecurity('twoFactor',!security.twoFactor)}>{security.twoFactor?'Enabled':'Enable'}</button></div><label className="security-timeout">Idle Timeout (minutes)<input type="number" min="5" max="1440" value={security.idle} onChange={event=>updateSecurity('idle',event.target.value)}/><small>Admin sessions end after this many minutes without keyboard or mouse activity. A warning appears 60 seconds before sign-out. Minimum 5, maximum 1440 (24 hours). This value also sets the access-token lifetime issued at sign-in.</small></label><button className="primary settings-save" onClick={save}><Icon name="portal"/>Save Security Settings</button></section>
  </div>:activeTab==='Payment'?<section className="settings-card payment-settings-card"><div className="settings-card-heading"><span><Icon name="access"/></span><div><h3>Guest Payment Gateway</h3><p>Gateway used to accept payments from WiFi guests on paid plans.</p></div></div><div className="payment-settings-fields"><label>Gateway Type<select value={payment.gateway} onChange={event=>updatePayment('gateway',event.target.value)}><option>None</option><option>Razorpay</option><option>Stripe</option><option>PayPal</option></select></label><label>Currency<input value={payment.currency} onChange={event=>updatePayment('currency',event.target.value.toUpperCase())} maxLength={3}/></label></div><button className="primary settings-save" onClick={save}><Icon name="portal"/>Save Payment Gateway</button></section>:activeTab==='Templates'?<div className="templates-settings-view">{!templateView?<section className="settings-card templates-entry-card" onClick={()=>setTemplateView(true)}><div className="settings-card-heading"><span><Icon name="layers"/></span><div><h3>Message Templates</h3><p>Manage SMS, email, and payment notification templates.</p></div><b className="templates-entry-arrow">›</b></div></section>:<section className="templates-detail-card"><div className="templates-detail-head"><button className="templates-back" onClick={()=>setTemplateView(false)} aria-label="Back to template settings">←</button><div><h2>Message Templates</h2><p>Manage SMS, email, and payment notification templates.</p></div><button className="primary" onClick={()=>onNotify('New template creation is simulated in this demo.')}>＋ New Template</button></div><div className="template-tabs">{[['SMS Templates','support'],['Email Templates','portal'],['Payment Gateway','access']].map(([tab,icon])=><button key={tab} className={templateTab===tab?'active':''} onClick={()=>setTemplateTab(tab)}><Icon name={icon}/>{tab}</button>)}</div>{templateTab==='Payment Gateway'?<div className="template-payment-panel"><h3>Payment Notification Templates</h3><p>Configure the messages shown when guests complete a paid WiFi checkout.</p><label>Payment confirmation subject<input defaultValue="Payment received — {{amount}}"/></label><label>Confirmation message<textarea defaultValue="Thanks for your payment. Your WiFi access is ready." rows="4"/></label><button className="primary" onClick={save}>Save Payment Template</button></div>:<div className="template-records"><h4>ACTIVE</h4>{(templateTab==='SMS Templates'?[['Auth Code','System Default'],['Guest Welcome','System Default'],['Session Expiry','System Default']]:[['Welcome Email','System Default'],['Voucher Delivery','System Default'],['Payment Receipt','System Default']]).map(([name,type])=><button className="template-record" key={name} onClick={()=>onNotify(`${name} template selected in this demo.`)}><span className="template-record-icon"><Icon name={templateTab==='SMS Templates'?'support':'portal'}/></span><span className="template-record-copy"><b>{name}</b><small>v1 <i>{type}</i> <em>active</em></small></span><span className="template-record-arrow">›</span></button>)}</div>}</section>}</div>:activeTab==='Integrations'?<div className="integrations-settings-view">{!integrationView?<section className="settings-card templates-entry-card" onClick={()=>setIntegrationView(true)}><div className="settings-card-heading"><span><Icon name="network"/></span><div><h3>Service Providers</h3><p>Configure payment gateways, SMS providers, and email services.</p></div><b className="templates-entry-arrow">›</b></div></section>:<section className="integrations-detail-card"><div className="templates-detail-head"><button className="templates-back" onClick={()=>setIntegrationView(false)} aria-label="Back to integrations">←</button><div><h2>Service Providers</h2><p>Connect the services that power guest access and notifications.</p></div></div><div className="integration-provider-grid">{[['Payment Gateway','access','Razorpay · Demo'],['SMS Provider','support','Twilio · Demo'],['Email Service','portal','SendGrid · Demo'],['Analytics','monitoring','PostHog · Demo']].map(([name,icon,provider])=><button key={name} className={`integration-provider ${integrationProvider===name?'selected':''}`} onClick={()=>setIntegrationProvider(name)}><span><Icon name={icon}/></span><b>{name}</b><small>{provider}</small><em>Configure <i>›</i></em></button>)}</div><div className="integration-config"><div className="settings-card-heading"><span><Icon name={integrationProvider==='Payment Gateway'?'access':integrationProvider==='SMS Provider'?'support':integrationProvider==='Email Service'?'portal':'monitoring'}/></span><div><h3>{integrationProvider}</h3><p>Demo configuration for {integrationProvider.toLowerCase()}.</p></div></div><div className="settings-option-grid"><label>Connection status<select defaultValue="Demo mode"><option>Demo mode</option><option>Connected</option><option>Disabled</option></select></label><label>Provider region<select defaultValue="Asia Pacific"><option>Asia Pacific</option><option>Europe</option><option>North America</option></select></label><div className="settings-info"><Icon name="dashboard"/><p>No external service calls are made. Provider credentials remain local to this static demo.</p></div></div><button className="primary settings-save" onClick={()=>onNotify(`${integrationProvider} settings saved locally for this demo.`)}>Save {integrationProvider}</button></div></section>}</div>:<section className="settings-card settings-tab-panel"><div className="settings-card-heading"><span><Icon name={tabs.find(tab=>tab[0]===activeTab)[1]}/></span><div><h3>{panelCopy[activeTab][0]}</h3><p>{panelCopy[activeTab][1]}</p></div></div><div className="settings-option-grid"><label>Workspace status<select defaultValue="Enabled"><option>Enabled</option><option>Disabled</option></select></label><label>Default visibility<select defaultValue="All administrators"><option>All administrators</option><option>Client administrators</option><option>Private</option></select></label><div className="settings-info"><Icon name="dashboard"/><p>{panelCopy[activeTab][2]}</p></div></div><button className="primary settings-save" onClick={save}>Save {activeTab}</button></section>}
 </section>;
}
function Chart({title}) { const values=[42,58,47,72,61,84,69,92,75,88,66,96];
 return <section className="panel chart-panel">
<div className="panel-head">
<div>
<h3>{title}</h3>
<p>Sample activity · Last 12 periods</p>
</div>
<Badge>DEMO DATA</Badge>
</div>
<div className="chart">
<div className="chart-y">
<span>100%</span>
<span>75%</span>
<span>50%</span>
<span>25%</span>
<span>0</span>
</div>
<div className="chart-bars">{values.map((v,i)=>
<div className="bar-wrap" key={i}>
<div className="bar" style={{height:`${v}%`}}/>
<small>{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</small>
</div>)}</div>
</div>
</section>;
 }
function LocationsOverview({locations,routers,sessions}) {
 const [selectedRegion,setSelectedRegion]=useState('All locations');
 const [mapVisible,setMapVisible]=useState(true);
 const enriched=locations.map(location=>{
  const locationRouters=routers.filter(router=>router.location===location.name);
  const locationSessions=sessions.filter(session=>session.location===location.name&&session.status==='Active');
  return {
   ...location,
   online:locationRouters.some(router=>router.status==='Online'),
   ip:locationRouters[0]?.ip||'—',
   activeUsers:locationSessions.length
  };
 });
 const regions=['All locations',...Array.from(new Set(enriched.map(location=>location.city)))];
 const visibleLocations=selectedRegion==='All locations'?enriched:enriched.filter(location=>location.city===selectedRegion);
 const grouped=visibleLocations.reduce((result,location)=>{
  (result[location.city]||(result[location.city]=[])).push(location);
  return result;
 },{});
 const online=enriched.filter(location=>location.online).length;
 const activeUsers=enriched.reduce((total,location)=>total+location.activeUsers,0);
 const totalGuests=enriched.reduce((total,location)=>total+location.guests,0);
 return <section className="location-overview">
 <div className="location-title-row">
  <div className="location-title">
   <span className="location-title-icon"><Icon name="network"/></span>
   <div><h2>Site Overview</h2><p>{enriched.length} sites across {regions.length-1} regions · <strong>{online} online</strong> · <em>{enriched.length-online} offline</em></p></div>
  </div>
  <button className="primary location-map-toggle" onClick={()=>setMapVisible(value=>!value)}><Icon name="portal"/>{mapVisible?'Hide Map':'Show Map'}</button>
 </div>
 <div className="location-stats">
  <div><span><Icon name="dashboard"/>Total Sites</span><strong>{enriched.length}</strong></div>
  <div className="online-stat"><span><Icon name="network"/>Online</span><strong>{online}</strong></div>
  <div><span><Icon name="clients"/>Active Users</span><strong>{activeUsers}</strong></div>
  <div><span><Icon name="monitoring"/>Total Guests</span><strong>{totalGuests.toLocaleString()}</strong></div>
 </div>
 <div className={`location-content${mapVisible?'':' map-hidden'}`}>
  <aside className="location-filter panel">
   <h3>Filter by Location</h3>
   {regions.map(region=><button key={region} className={selectedRegion===region?'selected':''} onClick={()=>setSelectedRegion(region)}>{region}</button>)}
  </aside>
  {mapVisible&&<div className="location-map panel"><Icon name="portal"/><strong>No sites with coordinates.</strong><p>Add latitude/longitude to your routers to see them on the map.</p></div>}
 </div>
 <div className="location-groups">
  {Object.entries(grouped).map(([region,regionLocations])=><section key={region} className="location-region">
   <div className="location-region-head"><h3><Icon name="dashboard"/>{region}</h3><span>{regionLocations.length} {regionLocations.length===1?'site':'sites'}</span></div>
   <div className="location-cards">{regionLocations.map(location=><article className="location-card" key={location.id}>
    <div className="location-card-head"><span className={`location-wifi ${location.online?'is-online':''}`}><Icon name="network"/></span><div><h4>{location.name}</h4><small>{location.ip}</small></div><Badge tone={location.online?'green':'red'}>{location.online?'Online':'Offline'}</Badge></div>
    {!location.online&&<div className="location-alert">⚠ Router is offline — guests cannot connect</div>}
    <div className="location-card-summary"><span>⌖ &nbsp;No coordinates</span><b>—</b><span>♙ &nbsp;Active Users</span><strong>{location.activeUsers}</strong></div>
    <div className="location-card-metrics"><span>Unique<b>{location.guests}</b></span><span>Repeat<b>0</b></span><span>Sessions<b>{location.activeUsers}</b></span><span>↕ Usage<b>0 MB</b></span></div>
   </article>)}</div>
  </section>)}
 </div>
 </section>;
}
function RoutersOverview({routers,locations,sessions,onAdd,onDetails}) {
 const [query,setQuery]=useState('');
 const locationCity=Object.fromEntries(locations.map(location=>[location.name,location.city]));
 const filtered=routers.filter(router=>[router.name,router.ip,router.location,router.model].join(' ').toLowerCase().includes(query.toLowerCase()));
 const online=routers.filter(router=>router.status==='Online').length;
 return <section className="router-overview">
 <div className="router-title-row">
  <div className="router-title">
   <span className="router-title-icon"><Icon name="network"/></span>
   <div><h2>Network Devices</h2><p>{routers.length} devices registered · <strong>{online} online</strong></p></div>
  </div>
  <button className="primary router-add" onClick={onAdd}>＋ &nbsp;Add Router</button>
 </div>
 <div className="router-search-row">
  <label className="router-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by name, IP, or location..." aria-label="Search routers"/></label>
  <span>{filtered.length} of {routers.length}</span>
 </div>
 <div className="router-cards">{filtered.map(router=>{
  const activeUsers=sessions.filter(session=>session.router===router.name&&session.status==='Active').length;
  const city=locationCity[router.location]||'Unassigned';
  return <article className="router-card" key={router.id}>
   <div className="router-card-top"><span className={`router-device-icon ${router.status==='Online'?'is-online':''}`}><Icon name="network"/></span><div className="router-actions"><button title="View router details" aria-label={`View ${router.name} details`} onClick={()=>onDetails('routers',router)}>⌗</button><button title="Test connection" aria-label={`Test ${router.name} connection`} onClick={()=>onDetails('routers',router)}>ϟ</button><button title="Edit router" aria-label={`Edit ${router.name}`} onClick={()=>onDetails('routers',router)}>♢</button><button title="Delete router" aria-label={`Delete ${router.name}`} onClick={()=>onDetails('routers',router)}>♲</button></div></div>
   <div className="router-card-name"><div><h3>{router.name}</h3><p>{router.model}</p></div><Badge tone={router.status==='Online'?'green':'red'}>{router.status}</Badge></div>
   <div className="router-location">⌖ &nbsp;{router.location}</div>
   <div className="router-secret"><span>⚿ &nbsp;••••••••</span><Badge tone={router.status==='Online'?'green':'red'}>{router.status}</Badge></div>
   <div className="router-info-grid"><div><span>Last seen</span><b>{router.status==='Online'?'Today':'Never'}</b></div><div><span>Uptime</span><b>{router.uptime}</b></div><div><span>Active users</span><b>{activeUsers}</b></div></div>
   <small className="router-meta">REGION: {city.toUpperCase()} · SNMP: {router.status==='Online'?'ENABLED':'DISABLED'}</small>
  </article>;
 })}</div>
 {filtered.length===0&&<div className="panel empty">No routers match your search.</div>}
 </section>;
}
function RouterCreateForm({locations,onCancel,onSubmit,onNotify}) {
 const [values,setValues]=useState({
  location:locations[0]?.city||'',
  name:'',
  ip:'',
  locationLabel:'',
  region:'',
  latitude:'',
  longitude:'',
  description:'',
  snmp:false
 });
 const [secret,setSecret]=useState('TW-'+Math.random().toString(36).slice(2,30).toUpperCase());
 const [showSecret,setShowSecret]=useState(false);
 const update=(key,value)=>setValues(current=>({...current,[key]:value}));
 const copySecret=async()=>{
  try {
   await navigator.clipboard.writeText(secret);
  } catch {
   onNotify('Clipboard access is unavailable in this browser.');
  }
 };
 const submit=event=>{
  event.preventDefault();
  const selectedLocation=locations.find(location=>location.city===values.location);
  onSubmit({
   name:values.name,
   ip:values.ip,
   location:selectedLocation?.name||values.location,
   model:values.locationLabel||'Network router',
   sharedSecret:secret,
   region:values.region||values.location,
   latitude:values.latitude,
   longitude:values.longitude,
   description:values.description,
   snmp:values.snmp,
   status:'Offline',
   uptime:'—',
   clients:0
  });
 };
 return <form className="router-create-form" onSubmit={submit}>
  <label className="router-form-field router-form-wide">Location
   <select value={values.location} onChange={event=>update('location',event.target.value)} required>{locations.map(location=><option key={location.id} value={location.city}>{location.city}</option>)}</select>
  </label>
  <div className="router-form-grid">
   <label className="router-form-field">Router Name *<input value={values.name} onChange={event=>update('name',event.target.value)} placeholder="e.g. Main Dining" required/></label>
   <label className="router-form-field">IP Address *<input value={values.ip} onChange={event=>update('ip',event.target.value)} placeholder="e.g. 192.168.88.1" required/></label>
  </div>
  <div className="router-secret-field">
   <label>Shared Secret (auto-generated)</label>
   <div className="router-secret-controls"><input type={showSecret?'text':'password'} value={secret} readOnly/><button type="button" aria-label={showSecret?'Hide shared secret':'Show shared secret'} onClick={()=>setShowSecret(value=>!value)}>◉</button><button type="button" aria-label="Copy shared secret" onClick={copySecret}>▣</button><button type="button" aria-label="Regenerate shared secret" onClick={()=>setSecret('TW-'+Math.random().toString(36).slice(2,30).toUpperCase())}>⟳</button></div>
   <small>Copy this secret — you’ll need it when configuring the router's RADIUS client.</small>
  </div>
  <div className="router-form-divider"/>
  <div className="router-form-grid">
   <label className="router-form-field">Location Label<input value={values.locationLabel} onChange={event=>update('locationLabel',event.target.value)} placeholder="e.g. Main Lobby"/></label>
   <label className="router-form-field">Region<input value={values.region} onChange={event=>update('region',event.target.value)} placeholder="e.g. East"/></label>
   <label className="router-form-field">Latitude<input value={values.latitude} onChange={event=>update('latitude',event.target.value)} placeholder="e.g. 25.2048"/></label>
   <label className="router-form-field">Longitude<input value={values.longitude} onChange={event=>update('longitude',event.target.value)} placeholder="e.g. 55.2708"/></label>
  </div>
  <label className="router-form-field router-form-wide">Description<textarea value={values.description} onChange={event=>update('description',event.target.value)} placeholder="e.g. Main Lobby Router"/></label>
  <label className="router-snmp"><input type="checkbox" checked={values.snmp} onChange={event=>update('snmp',event.target.checked)}/> Enable SNMP polling</label>
  <div className="modal-actions"><button type="button" className="outline" onClick={onCancel}>Cancel</button><button type="submit" className="primary">Add Router</button></div>
 </form>;
}
function PlanCreateForm({onCancel,onSubmit}) {
 const [values,setValues]=useState({
  name:'',
  type:'Time based',
  duration:'120',
  download:'',
  upload:'',
  currency:'INR',
  price:'',
  tax:'',
  users:'',
  expiry:''
 });
 const update=(key,value)=>setValues(current=>({...current,[key]:value}));
 const submit=event=>{
  event.preventDefault();
  onSubmit({
   name:values.name,
   type:values.type,
   duration:values.type==='Unlimited'?'Unlimited':`${values.duration} min`,
   speed:values.download||'—',
   uploadSpeed:values.upload||'—',
   data:values.type==='Unlimited'?'Unlimited':'—',
   users:values.users||'—',
   price:values.price?`₹${values.price}`:'Free',
   tax:values.tax?`${values.tax}%`:'—',
   expiry:values.expiry||'No expiry',
   status:'Active'
  });
 };
 return <form className="plan-create-form" onSubmit={submit}>
  <label className="plan-form-field">Plan Name *<input value={values.name} onChange={event=>update('name',event.target.value)} placeholder="e.g. Premium 2hr / 10Mbps" required/></label>
  <fieldset className="plan-type-field"><legend>Plan Type *</legend><div className="plan-type-options">
   {[['Time based','Session expires after a set duration'],['Fair Usage (FUP)','Throttles or disconnects after data cap'],['Unlimited','No time or data restrictions']].map(([type,description])=><button type="button" key={type} className={values.type===type?'selected':''} onClick={()=>update('type',type)}><b>{type}</b><small>{description}</small></button>)}
  </div></fieldset>
  {values.type!=='Unlimited'&&<label className="plan-form-field">Session Duration (minutes) *<input type="number" min="1" value={values.duration} onChange={event=>update('duration',event.target.value)} placeholder="120" required/><small>= {Math.floor(Number(values.duration||0)/60)}h</small></label>}
  <div className="plan-form-divider"/>
  <div className="plan-form-section-title">Speed Limits <small>(MikroTik format)</small></div>
  <div className="plan-form-grid"><label className="plan-form-field">⇩ &nbsp;Download Speed<input value={values.download} onChange={event=>update('download',event.target.value)} placeholder="e.g. 10M"/></label><label className="plan-form-field">⇧ &nbsp;Upload Speed<input value={values.upload} onChange={event=>update('upload',event.target.value)} placeholder="e.g. 5M"/></label></div>
  <small className="plan-form-help">Use MikroTik notation: 1M = 1 Mbps, 512k = 512 Kbps.</small>
  <button type="button" className="plan-burst-row">⌁ &nbsp; <b>Burst Speed</b> <small>(optional)</small><span>›</span></button>
  <div className="plan-form-section-title">＄ &nbsp;Pricing <small>(optional)</small></div>
  <div className="plan-form-grid plan-pricing-grid"><label className="plan-form-field">Currency<select value={values.currency} onChange={event=>update('currency',event.target.value)}><option value="INR">₹ INR</option><option value="USD">$ USD</option></select></label><label className="plan-form-field">Price<input type="number" min="0" step="0.01" value={values.price} onChange={event=>update('price',event.target.value)} placeholder="0.00"/></label><label className="plan-form-field">Tax %<input type="number" min="0" value={values.tax} onChange={event=>update('tax',event.target.value)} placeholder="e.g. 18"/></label></div>
  <div className="plan-form-divider"/>
  <label className="plan-form-field">♙ &nbsp;Max Simultaneous Users <small>(optional)</small><input type="number" min="1" value={values.users} onChange={event=>update('users',event.target.value)} placeholder="e.g. 1"/><small>Limits how many devices can use this plan simultaneously (RADIUS Simultaneous-Use).</small></label>
  <label className="plan-form-field">▣ &nbsp;Plan Expiry Date <small>(optional)</small><input type="date" value={values.expiry} onChange={event=>update('expiry',event.target.value)}/><small>Plan will automatically be marked as expired after this date. Leave empty for no expiry.</small></label>
  <div className="modal-actions"><button type="button" className="outline" onClick={onCancel}>Cancel</button><button type="submit" className="primary">Create Plan</button></div>
 </form>;
}
function PlansOverview({plans,onAdd,onDetails}) {
 const [query,setQuery]=useState('');
 const filtered=plans.filter(plan=>[plan.name,plan.type,plan.duration,plan.speed,plan.data].join(' ').toLowerCase().includes(query.toLowerCase()));
 const active=plans.filter(plan=>plan.status==='Active').length;
 return <section className="plans-overview">
  <div className="plans-title-row">
   <div className="plans-title"><span className="plans-title-icon"><Icon name="access"/></span><div><h2>Access Plans</h2><p>{plans.length} plans configured · <strong>{active} active</strong> · <em>{plans.length-active} inactive</em></p></div></div>
   <div className="plans-actions"><button className="plan-view-toggle active" aria-label="Grid view">▦</button><button className="plan-view-toggle" aria-label="List view">☷</button><button className="primary" onClick={onAdd}>＋ &nbsp;Create Plan</button></div>
  </div>
  <div className="plans-search-row"><label className="plans-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by plan name or type..." aria-label="Search plans"/></label><span>{filtered.length} of {plans.length}</span></div>
  <div className="plan-cards">{filtered.map(plan=><article className="plan-card" key={plan.id}>
   <div className="plan-card-top"><span className={`plan-type-icon ${plan.type==='Unlimited'?'unlimited':plan.type==='Data based'?'data':''}`}><Icon name="access"/></span><div className="plan-card-actions"><button title="Edit plan" aria-label={`Edit ${plan.name}`} onClick={()=>onDetails('plans',plan)}>♢</button><button title="Delete plan" aria-label={`Delete ${plan.name}`} onClick={()=>onDetails('plans',plan)}>♲</button></div></div>
   <div className="plan-card-title"><div><h3>{plan.name}</h3><span>{plan.type}</span></div></div>
   <div className="plan-price">{plan.price}<small> / {plan.duration}</small></div>
   <div className="plan-detail-grid"><div><span>◷ &nbsp;Duration</span><b>{plan.duration}</b></div><div><span>⇩ &nbsp;Download</span><b>{plan.speed}</b></div><div><span>⇧ &nbsp;Upload</span><b>—</b></div><div><span>♙ &nbsp;Max Users</span><b>{plan.users}</b></div></div>
   <div className="plan-card-footer"><Badge tone={plan.status==='Active'?'green':'blue'}>{plan.status}</Badge><span className={`plan-switch ${plan.status==='Active'?'on':''}`} aria-label={`${plan.status} plan`}/></div>
  </article>)}</div>
  {filtered.length===0&&<div className="panel empty">No plans match your search.</div>}
 </section>;
}
function VouchersOverview({vouchers,onDetails,onGenerate}) {
 const [query,setQuery]=useState('');
 const [statusFilter,setStatusFilter]=useState('All statuses');
 const [planFilter,setPlanFilter]=useState('All plans');
 const plans=Array.from(new Set(vouchers.map(voucher=>voucher.plan)));
 const filtered=vouchers.filter(voucher=>(statusFilter==='All statuses'||voucher.status===statusFilter)&&(planFilter==='All plans'||voucher.plan===planFilter)&&voucher.code.toLowerCase().includes(query.toLowerCase()));
 const unused=vouchers.filter(voucher=>voucher.status==='Active').length;
 const used=vouchers.filter(voucher=>voucher.status==='Used').length;
 const expired=vouchers.filter(voucher=>voucher.status==='Expired').length;
 const disabled=vouchers.filter(voucher=>voucher.status==='Disabled').length;
 return <section className="vouchers-overview">
  <div className="vouchers-title-row">
   <div className="vouchers-title"><span className="vouchers-title-icon"><Icon name="access"/></span><div><h2>Voucher Management</h2><p>{vouchers.length} vouchers total · <strong>{unused} unused</strong> · <em>{expired} expired</em> · <b>{disabled} disabled</b></p></div></div>
   <div className="vouchers-actions"><button className="outline" onClick={()=>onGenerate('Print cards')}>▣ &nbsp;Print Cards</button><button className="outline" onClick={()=>onGenerate('Export CSV')}>⇩ &nbsp;Export CSV</button><button className="primary" onClick={()=>onGenerate('Generate vouchers')}>＋ &nbsp;Generate Vouchers</button></div>
  </div>
  <div className="voucher-stats"><div><span>Total</span><strong>{vouchers.length}</strong></div><div className="green"><span>Unused</span><strong>{unused}</strong></div><div><span>Used</span><strong>{used}</strong></div><div className="red"><span>Expired</span><strong>{expired}</strong></div><div className="amber"><span>Disabled</span><strong>{disabled}</strong></div></div>
  <div className="voucher-filters"><label className="voucher-search"><span>⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by code..." aria-label="Search vouchers"/></label><select value={statusFilter} onChange={event=>setStatusFilter(event.target.value)} aria-label="Filter vouchers by status"><option>All statuses</option><option>Active</option><option>Used</option><option>Expired</option><option>Disabled</option></select><select value={planFilter} onChange={event=>setPlanFilter(event.target.value)} aria-label="Filter vouchers by plan"><option>All plans</option>{plans.map(plan=><option key={plan}>{plan}</option>)}</select></div>
  <div className="voucher-table-wrap"><table className="voucher-table"><thead><tr><th>CODE</th><th>PLAN</th><th>ROUTER</th><th>STATUS</th><th>EXPIRES</th><th>CREATED</th><th>ACTION</th></tr></thead><tbody>{filtered.map(voucher=><tr key={voucher.id}><td><b>{voucher.code}</b></td><td>{voucher.plan}</td><td>Central Business Hotel</td><td><Badge tone={voucher.status==='Active'?'green':voucher.status==='Disabled'?'amber':'red'}>{voucher.status.toUpperCase()}</Badge></td><td><span className={voucher.status==='Expired'?'voucher-expired':''}>{voucher.expires}</span><small>Demo date · 11:59 AM</small></td><td>{voucher.created}<small>GMT+5:30</small></td><td><button className="voucher-action" onClick={()=>onDetails('vouchers',voucher)}>{voucher.status==='Disabled'?'♧ Activate':'⊘ Disable'}</button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">No vouchers match your filters.</div>}</div>
 </section>;
}
function PaymentsOverview({payments,onDetails,onNotify}) {
 const [query,setQuery]=useState('');
 const [status,setStatus]=useState('All');
 const [gateway,setGateway]=useState('All');
 const [fromDate,setFromDate]=useState('');
 const [toDate,setToDate]=useState('');
 const paid=payments.filter(payment=>payment.status==='Paid');
 const pending=payments.filter(payment=>payment.status==='Pending');
 const failed=payments.filter(payment=>payment.status==='Failed');
 const revenue=paid.reduce((total,payment)=>total+Number(String(payment.amount).replace(/[^\d.]/g,'')),0);
 const filtered=payments.filter(payment=>{
  const paymentDate=new Date(payment.date);
  return (status==='All'||payment.status===status)&&(gateway==='All'||gateway==='AblePay')&&(!fromDate||paymentDate>=new Date(fromDate))&&(!toDate||paymentDate<=new Date(`${toDate}T23:59:59`))&&[payment.id,payment.client,payment.invoice,payment.amount].join(' ').toLowerCase().includes(query.toLowerCase());
 });
 return <section className="payments-overview">
  <div className="payments-title-row"><div><h2>Payments</h2><p>Guest WiFi payments across AblePay, Stripe, and Razorpay.</p></div><button className="outline" onClick={()=>onNotify('Payment data refreshed for this demo.')}>⟳ &nbsp;Refresh</button></div>
  <div className="payment-stats"><div><span>▰ &nbsp;Today's Paid WiFi Revenue</span><strong>₹{revenue.toLocaleString('en-IN',{minimumFractionDigits:2})}</strong></div><div className="green"><span>◉ &nbsp;Successful Payments (30d)</span><strong>{paid.length}</strong></div><div className="red"><span>⊗ &nbsp;Failed Payments (30d)</span><strong>{failed.length}</strong></div><div className="amber"><span>◷ &nbsp;Pending Payments (30d)</span><strong>{pending.length}</strong></div><div><span>⌁ &nbsp;Top Paid Plan (30d)</span><strong>—</strong></div></div>
  <div className="payment-insights"><section className="panel"><h3>Top 5 Plans (30d)</h3><p>No plan breakdown is available in the sample records.</p></section><section className="panel"><h3>Revenue by Location (30d)</h3><p>{paid.length?'No location breakdown is available in the sample records.':'No revenue recorded.'}</p></section></div>
  <section className="panel payment-chart"><h3>Revenue by Date (30d)</h3><p>{paid.length?'Revenue history is represented by the transaction list below.':'No completed payments in this window.'}</p></section>
  <section className="panel payment-filters"><div><label>From<input type="date" value={fromDate} onChange={event=>setFromDate(event.target.value)}/></label><label>To<input type="date" value={toDate} onChange={event=>setToDate(event.target.value)}/></label><label>Status<select value={status} onChange={event=>setStatus(event.target.value)}><option>All</option><option>Paid</option><option>Pending</option><option>Failed</option></select></label><label>Gateway<select value={gateway} onChange={event=>setGateway(event.target.value)}><option>All</option><option>AblePay</option><option>Stripe</option><option>Razorpay</option></select></label><label className="payment-query">Search<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Order id / payment id / email"/></label><button className="primary" onClick={()=>onNotify('Payment filters applied locally.')}>Apply</button></div><div><button className="outline" onClick={()=>{setStatus('All');setGateway('All');setQuery('');setFromDate('');setToDate('');}}>Reset</button><button className="outline" onClick={()=>onNotify('Payment CSV export simulated.')}>⇩ Export CSV</button></div></section>
  <section className="panel payment-transactions"><div className="panel-head"><h3>Transactions</h3><span>{filtered.length} total</span></div><div className="table-wrap"><table><thead><tr><th>When</th><th>Org</th><th>Location</th><th>Plan</th><th>Gateway</th><th>Amount</th><th>Status</th><th>Order</th></tr></thead><tbody>{filtered.map(payment=><tr key={payment.id}><td>{payment.date}</td><td>{payment.client}</td><td>Central Business Hotel</td><td><b>{payment.plan}</b></td><td>AblePay</td><td><b>{payment.amount}</b></td><td><Badge>{payment.status}</Badge></td><td><button className="link-btn" onClick={()=>onDetails('payments',payment)}>{payment.id}</button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">No transactions match the current filters.</div>}</div></section>
 </section>;
}
function AdMarketplaceOverview({ads,onNotify}) {
 const [tab,setTab]=useState('campaigns');
 const [currency,setCurrency]=useState('GBP');
 const [cpm,setCpm]=useState('5');
 const [cpc,setCpc]=useState('0.5');
 const totalImpressions=ads.reduce((sum,ad)=>sum+Number(ad.impressions||0),0);
 const live=ads.filter(ad=>ad.status==='Active');
 return <section className="marketplace-overview">
  <div className="marketplace-title-row"><div><h2><Icon name="portal"/> Ad Marketplace</h2><p>Sell ad slots on your captive portal to local businesses. Earn revenue from every WiFi connection.</p></div><button className="primary" onClick={()=>onNotify('New campaign creation is available in the demo.')}>＋ New Campaign</button></div>
  <div className="marketplace-stats"><div><span className="stat-icon mint">＄</span><small>Est. Revenue</small><strong>£0.00</strong></div><div><span className="stat-icon blue">◉</span><small>Impressions</small><strong>{totalImpressions.toLocaleString()}</strong></div><div><span className="stat-icon purple">✣</span><small>Clicks</small><strong>0</strong></div><div><span className="stat-icon orange">◎</span><small>Active Campaigns</small><strong>{live.length}</strong></div></div>
  <div className="ad-pricing"><span className="pricing-icon">✧</span><div className="pricing-copy"><h3>Ad Pricing (GBP)</h3><p>Set your rates for local advertisers. Revenue = (impressions ÷ 1000 × CPM) + (clicks × CPC)</p></div><label>Currency<select value={currency} onChange={event=>setCurrency(event.target.value)}><option>GBP</option><option>INR</option><option>USD</option></select></label><label>CPM (£/1000 views)<input value={cpm} onChange={event=>setCpm(event.target.value)}/></label><label>CPC (£/click)<input value={cpc} onChange={event=>setCpc(event.target.value)}/></label><button className="primary" onClick={()=>onNotify(`Ad rates saved: ${currency} ${cpm} CPM / ${cpc} CPC.`)}>▣ Save Rates</button><small className="pricing-note">Avg portal: 500–2000 guests/month · Est. revenue per venue: £30–£110/month · Per-ad overrides available in ad settings</small></div>
  <div className="marketplace-tabs"><button className={tab==='campaigns'?'active':''} onClick={()=>setTab('campaigns')}>⚑ Campaigns ({ads.length})</button><button className={tab==='performance'?'active':''} onClick={()=>setTab('performance')}>▥ Performance</button></div>
  {tab==='campaigns'?<><h3 className="marketplace-section-title"><span>ϟ</span> Live ({live.length})</h3><div className="campaign-grid">{ads.map(ad=><article className="campaign-card" key={ad.id}><div className="campaign-art"><span>{ad.name.split(' ')[0]}</span><Badge tone={ad.status==='Active'?'green':'blue'}>{ad.status}</Badge></div><div className="campaign-body"><div><h3>{ad.name}</h3><p>{ad.placement}</p></div><div className="campaign-metrics"><span><b>{Number(ad.impressions||0).toLocaleString()}</b> impressions</span><span><b>0</b> clicks</span></div><button className="outline" onClick={()=>onNotify(`${ad.name} campaign details opened.`)}>View campaign</button></div></article>)}</div></>:<section className="panel marketplace-performance"><h3>Campaign performance</h3><p>Performance reporting will populate as advertisers receive impressions and clicks.</p>{ads.map(ad=><div className="performance-row" key={ad.id}><b>{ad.name}</b><span>{Number(ad.impressions||0).toLocaleString()} impressions</span><span>0 clicks</span><Badge>{ad.status}</Badge></div>)}</section>}
 </section>;
}
function AIAdsOverview({ads,onNotify}) {
 const [form,setForm]=useState({name:'',venue:'',goal:'',audience:'',offer:''});
 const [result,setResult]=useState(null);
 const update=field=>event=>setForm(current=>({...current,[field]:event.target.value}));
 const generate=event=>{
  event.preventDefault();
  const name=form.name.trim()||'Weekend WiFi Special';
  const venue=form.venue.trim()||'local venue';
  setResult({title:name,copy:`Discover a better ${venue} experience. Connect, relax and enjoy an exclusive offer designed just for you.`,offer:form.offer.trim()||'Connect today and enjoy a special offer.',channels:'Captive portal, WhatsApp, SMS, email'});
  onNotify('AI campaign copy generated from your campaign brief.');
 };
 return <section className="ai-ads-overview">
  <div className="ai-ads-heading"><span className="ai-ads-heading-icon">✣</span><div><h2>AI Ad Generator</h2><p>Generate venue marketing copy for captive portal, WhatsApp, SMS, email, and Instagram.</p></div></div>
  <div className="ai-generator-grid"><form className="ai-campaign-form" onSubmit={generate}><h3>New Campaign</h3><input value={form.name} onChange={update('name')} placeholder="Campaign name (e.g. Friday Lunch)"/><input value={form.venue} onChange={update('venue')} placeholder="Venue type (e.g. café, salon, hotel)"/><input value={form.goal} onChange={update('goal')} placeholder="Campaign goal"/><input value={form.audience} onChange={update('audience')} placeholder="Target audience"/><textarea value={form.offer} onChange={update('offer')} placeholder={"Offer details (what's on offer, terms, dates)"}/><div className="ai-select-row"><select aria-label="Tone"><option>friendly</option><option>premium</option><option>playful</option><option>urgent</option></select><select aria-label="Language"><option>en</option><option>hi</option><option>te</option></select><select aria-label="Channel"><option>All channels</option><option>Captive portal</option><option>WhatsApp</option><option>Instagram</option></select></div><button className="primary" type="submit">✣ &nbsp; Generate</button>{ads.length>0&&<small className="ai-existing-note">Based on {ads.length} existing ad records in this demo.</small>}</form><section className={`ai-result-panel ${result?'has-result':''}`}>{result?<><div className="ai-result-head"><span>GENERATED CAMPAIGN</span><Badge>PREVIEW</Badge></div><h2>{result.title}</h2><p>{result.copy}</p><div className="ai-result-offer"><b>Offer</b><span>{result.offer}</span></div><div className="ai-result-channels"><small>Recommended channels</small><span>{result.channels}</span></div><button className="outline" onClick={()=>onNotify('Generated campaign copied to the demo workspace.')}>Use this campaign</button></>:<><span className="ai-empty-icon">✣</span><b>No campaign selected</b><p>Generate a new campaign or pick one from the list.</p></>}</section></div>
 </section>;
}
function GuestFeedbackOverview() {
 const [filter,setFilter]=useState('All');
 const feedback=[
  {id:'FDB-01',rating:2,comment:'Wi-Fi was slow near the conference hall.',status:'New',date:'16 Dec 2026',filter:'1–3★'},
  {id:'FDB-02',rating:3,comment:'Connection worked, but the sign-in took too long.',status:'New',date:'15 Dec 2026',filter:'1–3★'},
  {id:'FDB-03',rating:5,comment:'Very easy to connect and excellent speed.',status:'Reviewed',date:'14 Dec 2026',filter:'4–5★'},
  {id:'FDB-04',rating:4,comment:'Reliable connection throughout my stay.',status:'Reviewed',date:'13 Dec 2026',filter:'4–5★'},
  {id:'FDB-05',rating:1,comment:'Could not connect from the outdoor seating area.',status:'New',date:'12 Dec 2026',filter:'1–3★'},
  {id:'FDB-06',rating:4,comment:'The portal was clear and quick to use.',status:'Reviewed',date:'11 Dec 2026',filter:'4–5★'},
  {id:'FDB-07',rating:2,comment:'Had to retry the voucher code several times.',status:'New',date:'10 Dec 2026',filter:'1–3★'}
 ];
 const average=feedback.reduce((sum,item)=>sum+item.rating,0)/feedback.length;
 const visible=feedback.filter(item=>filter==='All'||item.filter===filter||filter==='New'&&item.status==='New');
 return <section className="guest-feedback-overview">
  <div className="feedback-heading"><span className="feedback-heading-icon">!</span><div><h2>Guest Feedback</h2><p>Private feedback from guests who rated below the review gate threshold. These never reach Google Reviews.</p></div></div>
  <div className="feedback-stats"><div><strong>{feedback.length}</strong><span>Total Responses</span></div><div><strong>{average.toFixed(1)} ★</strong><span>Avg. Rating</span></div><div className="positive"><strong>{feedback.filter(item=>item.rating>=4).length}</strong><span>Positive (4–5★)</span></div><div className="attention"><strong>{feedback.filter(item=>item.rating<=3).length}</strong><span>Needs Attention (1–3★)</span></div></div>
  <div className="feedback-filters"><span>▽</span>{['All','1–3★','4–5★','New'].map(item=><button key={item} className={filter===item?'active':''} onClick={()=>setFilter(item)}>{item}</button>)}</div>
  <section className="feedback-table"><div className="feedback-table-head"><span>Rating</span><span>Comment</span><span>Status</span><span>Date</span></div>{visible.length===0?<div className="feedback-empty">No feedback matches this filter.</div>:visible.map(item=><div className="feedback-row" key={item.id}><span className="feedback-rating">{'★'.repeat(item.rating)}<small>{'☆'.repeat(5-item.rating)}</small></span><span>{item.comment}</span><span><Badge tone={item.status==='New'?'amber':'green'}>{item.status}</Badge></span><span>{item.date}</span></div>)}</section>
 </section>;
}
function GuestsOverview({guests,onNotify}) {
 const [query,setQuery]=useState('');
 const [status,setStatus]=useState('All');
 const active=guests.filter(guest=>guest.status==='Active').length;
 const expired=guests.filter(guest=>guest.status==='Expired').length;
 const filtered=guests.filter(guest=>(status==='All'||guest.status===status)&&[guest.name,guest.email,guest.location,guest.plan,guest.usage].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="guests-overview">
  <div className="guests-title-row"><div className="guests-heading"><span className="guests-heading-icon"><Icon name="clients"/></span><div><h2>Guest Activity</h2><p>Monitor and manage temporary Wi-Fi guest accounts.</p></div></div><button className="outline" onClick={()=>onNotify('Guest activity CSV export simulated.')}>⇩ &nbsp;Export CSV</button></div>
  <div className="guest-stats"><div className="selected"><span className="guest-stat-icon blue"><Icon name="clients"/></span><strong>{guests.length}</strong><small>Total Guests</small></div><div><span className="guest-stat-icon green">✓</span><strong>{active}</strong><small>Active</small></div><div><span className="guest-stat-icon gray">⊗</span><strong>{expired}</strong><small>Expired</small></div></div>
  <section className="guest-list-panel"><div className="guest-list-toolbar"><h3>▽ &nbsp;Guests <b>{filtered.length}</b></h3><div className="guest-list-actions"><select value={status} onChange={event=>setStatus(event.target.value)}><option>All</option><option>Active</option><option>Expired</option><option>Disabled</option></select><label>⌕<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by name, email, phone, use"/></label></div></div><div className="guest-table"><div className="guest-table-head"><span>Guest</span><span>Location</span><span>Plan</span><span>Status</span><span>Joined</span><span>Usage</span></div>{filtered.map(guest=><div className="guest-table-row" key={guest.id}><span><b>{guest.name}</b><small>{guest.email}</small></span><span>{guest.location}</span><span>{guest.plan}</span><span><Badge tone={guest.status==='Active'?'green':guest.status==='Expired'?'red':'amber'}>{guest.status}</Badge></span><span>{guest.joined}</span><span>{guest.usage}</span></div>)}</div><div className="guest-list-footer"><span>{filtered.length?`${filtered.length} guests`:'No guests'} </span><span>Rows <select defaultValue="50"><option>50</option><option>100</option></select> &nbsp; <button disabled>Prev</button> Page 1 of 1 <button disabled>Next</button></span></div></section>
 </section>;
}
function AnalyticsOverview({guests,sessions,locations,onNotify}) {
 const [range,setRange]=useState('30 days');
 const [groupBy,setGroupBy]=useState('Daily');
 const [search,setSearch]=useState('');
 const rangeFactor={'Today':0.24,'7 days':0.58,'30 days':1,'90 days':1.34};
 const factor=rangeFactor[range];
 const periodCount=groupBy==='Hourly'?24:range==='Today'?1:range==='7 days'?7:range==='30 days'?30:90;
 const uniqueGuests=Math.max(1,Math.round(guests.length*factor));
 const totalSessions=Math.max(1,Math.round(sessions.length*factor));
 const repeat=Math.max(0,Math.round(guests.filter(guest=>guest.plan==='Guest Plus').length*factor));
 const totalUsage=`${(9.8*factor).toFixed(1)} GB`;
 const profileRate=uniqueGuests?Math.round(repeat/uniqueGuests*100):0;
 const trafficValues=groupBy==='Hourly'?[18,24,31,26,38,44,52,48,61,72,65,58]:range==='Today'?[68]:range==='7 days'?[42,55,48,66,59,76,71]:range==='90 days'?[35,48,42,57,51,68,61,74,70,83,78,91]:[46,58,51,67,62,79,73,88,81,94,86,98];
 const peakHour=groupBy==='Hourly'?'18:00–19:00':range==='Today'?'14:00–15:00':'12:00–13:00';
 const locationRows=locations.filter(location=>location.name.toLowerCase().includes(search.toLowerCase()));
 return <section className="analytics-overview">
  <div className="analytics-title-row"><div className="analytics-heading"><span className="analytics-heading-icon">⌁</span><div><h2>Analytics</h2><p>Guest profiles, visit analytics, and location insights.</p></div></div><div className="analytics-export"><button className="outline" onClick={()=>onNotify('Guests CSV export simulated.')}>⇩ Guests CSV</button><button className="outline" onClick={()=>onNotify('Profiles CSV export simulated.')}>⇩ Profiles CSV</button><button className="outline" onClick={()=>onNotify('Locations CSV export simulated.')}>⇩ Locations CSV</button></div></div>
  <div className="analytics-filters"><label>Start Date<input type="date"/></label><label>End Date<input type="date"/></label><label className="analytics-search">Search<input value={search} onChange={event=>setSearch(event.target.value)} placeholder="⌕ email, username"/></label><span>Group By</span><div className="segmented"><button className={groupBy==='Daily'?'active':''} onClick={()=>setGroupBy('Daily')}>Daily</button><button className={groupBy==='Hourly'?'active':''} onClick={()=>setGroupBy('Hourly')}>Hourly</button></div>{['Today','7 days','30 days','90 days'].map(item=><button className={`range-btn ${range===item?'active':''}`} key={item} onClick={()=>setRange(item)}>{item}</button>)}<button className="primary" onClick={()=>onNotify(`Analytics updated for ${range}, grouped ${groupBy.toLowerCase()}.`)}>⌕ Apply</button></div>
  <div className="analytics-stats"><div><span className="analytics-stat-icon blue">♙</span><strong>{uniqueGuests}</strong><small>Unique<br/>Guests</small></div><div><span className="analytics-stat-icon green">⟳</span><strong>{repeat}</strong><small>Repeat<br/>Guests</small></div><div><span className="analytics-stat-icon blue">▥</span><strong>{totalSessions}</strong><small>Total<br/>Sessions</small></div><div><span className="analytics-stat-icon purple">▣</span><strong>{totalUsage}</strong><small>Data<br/>Usage</small></div><div><span className="analytics-stat-icon orange">♙</span><strong>{profileRate}%</strong><small>Profile capture<br/>rate ({repeat}/{uniqueGuests})</small></div><div><span className="analytics-stat-icon red">✉</span><strong>12%</strong><small>Marketing opt-in<br/>rate ({Math.max(1,Math.round(uniqueGuests*.12))}/{uniqueGuests})</small></div></div>
  <section className="analytics-panel funnel-panel"><div className="analytics-panel-title"><h3>Conversion Funnel</h3><span>{range} · {groupBy} · Overall: <b>{Math.round(totalSessions/Math.max(uniqueGuests*5,1)*100)}%</b> conversion</span></div>{[['Page Views',uniqueGuests*5,'blue'],['Auth Started',uniqueGuests*3,'purple'],['Authenticated',uniqueGuests*2,'green'],['Connected',totalSessions,'cyan']].map(([label,value,color])=><div className="funnel-row" key={label}><span>→ &nbsp;{label}</span><b>{value}</b><i className={color} style={{width:`${Math.max(value?Math.min(value/Math.max(uniqueGuests*5,1)*100,100):0,8)}%`}}/></div>)}</section>
  <div className="analytics-two-col"><section className="analytics-panel chart-panel"><div className="analytics-panel-title"><h3>Peak Hours</h3><span>{range} · Busiest: <b>{peakHour}</b></span></div><div className="analytics-peak-bars">{trafficValues.slice(0,groupBy==='Hourly'?12:Math.min(trafficValues.length,7)).map((value,index)=><i key={index} style={{height:`${value}%`}}/> )}</div><div className="analytics-chart-labels"><small>{groupBy==='Hourly'?'00:00　 06:00　 12:00　 18:00　 24:00':'Mon　　 Tue　　 Wed　　 Thu　　 Fri　　 Sat　　 Sun'}</small></div></section><section className="analytics-panel chart-panel"><h3>Device Breakdown</h3><div className="device-breakdown"><div><span className="device-dot blue"/>Mobile<strong>{Math.round(uniqueGuests*.62)}</strong></div><div><span className="device-dot purple"/>Desktop<strong>{Math.round(uniqueGuests*.25)}</strong></div><div><span className="device-dot green"/>Tablet<strong>{Math.max(1,uniqueGuests-Math.round(uniqueGuests*.62)-Math.round(uniqueGuests*.25))}</strong></div></div></section></div>
  <section className="analytics-panel traffic-panel"><div className="analytics-panel-title"><h3>▥ &nbsp;Traffic Trend</h3><span>{periodCount} {groupBy.toLowerCase()} periods · <i className="legend-blue"/> Sessions &nbsp;&nbsp; <i className="legend-green"/> Unique Guests</span></div><div className="analytics-trend-bars">{trafficValues.map((value,index)=><span key={index}><i style={{height:`${value}%`}}/><b style={{height:`${Math.max(value-15,12)}%`}}/></span>)}</div></section>
  <div className="analytics-bottom"><section className="analytics-panel profiles-panel"><h3>♙ &nbsp;Guest Profiles <b>{uniqueGuests}</b></h3>{guests.length===0?<div className="analytics-empty">No guest data found</div>:<div className="profile-mini-grid">{guests.slice(0,Math.min(4,uniqueGuests)).map(guest=><div key={guest.id}><b>{guest.name}</b><small>{guest.email}</small><span>{guest.location}</span></div>)}</div>}</section><section className="analytics-panel locations-panel"><h3>⌖ &nbsp;Location Analytics</h3>{locationRows.slice(0,5).map(location=><div className="location-analytic-card" key={location.id}><b>{location.name}</b><small>{location.city}</small><div><span>Unique<strong>{Math.max(1,Math.round(guests.filter(guest=>guest.location===location.name).length*factor))}</strong></span><span>Repeat<strong>{Math.max(0,Math.round(guests.filter(guest=>guest.location===location.name&&guest.plan==='Guest Plus').length*factor))}</strong></span><span>Sessions<strong>{Math.max(1,Math.round(sessions.filter(session=>session.location===location.name).length*factor))}</strong></span><span>Usage<strong>{(1.2*factor).toFixed(1)} GB</strong></span></div></div>)}</section></div>
 </section>;
}
function SessionsOverview({sessions,onNotify}) {
 const [tab,setTab]=useState('Active');
 const [query,setQuery]=useState('');
 const [range,setRange]=useState('Today');
 const visible=sessions.filter(session=>(tab==='Active'?session.status==='Active':true)&&[session.guest,session.router,session.location,session.ip].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="sessions-overview">
  <div className="sessions-heading"><span className="sessions-heading-icon">⌁</span><div><h2>Sessions</h2><p>Live and recent RADIUS accounting sessions for your tenants.</p></div></div>
  <div className="session-tabs"><button className={tab==='Active'?'active':''} onClick={()=>setTab('Active')}>Active</button><button className={tab==='Recent'?'active':''} onClick={()=>setTab('Recent')}>Recent</button></div>
  <div className="session-filters"><label className="session-search">Search (username / MAC / IP)<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="⌕ alice / AA:BB / 192.168."/></label><label>From<input type="date"/></label><label>To<input type="date"/></label><button className="primary" onClick={()=>onNotify(`Session filters applied for ${range}.`)}>Apply</button><button className="outline" onClick={()=>{setQuery('');setRange('Today');}}>Reset</button><button className="outline" onClick={()=>onNotify('Sessions CSV export simulated.')}>⇩ &nbsp;Export CSV</button></div>
  <div className="session-ranges"><span>Quick range:</span>{['Today','7 days','30 days','90 days','All time'].map(item=><button className={range===item?'active':''} key={item} onClick={()=>setRange(item)}>{item}</button>)}</div>
  <section className="session-table-panel"><div className="session-table"><div className="session-table-head"><span>Username</span><span>Router</span><span>Location</span><span>Start</span><span>Duration</span><span>Up / Down</span><span>Framed IP</span><span>MAC</span><span>Status</span></div>{visible.length?visible.map(session=><div className="session-table-row" key={session.id}><span>{session.guest}</span><span>{session.router}</span><span>{session.location}</span><span>12 Dec 2026<br/><small>14:12:08</small></span><span>{session.duration}</span><span>{session.usage}<br/><small>—</small></span><span>{session.ip}</span><span>AA:BB:CC:DD</span><span><Badge tone={session.status==='Active'?'green':'blue'}>{session.status}</Badge></span></div>):<div className="session-empty"><span>▥</span><b>{tab==='Active'?'No active sessions':'No recent sessions'}</b><p>Guest WiFi sessions will appear here once users connect.</p></div>}</div><div className="session-footer"><span>{visible.length?`${visible.length} sessions`:'No sessions'}</span><span>Rows <select defaultValue="50"><option>50</option><option>100</option></select> &nbsp; <button disabled>Prev</button> Page 1 of 1 <button disabled>Next</button></span></div></section>
 </section>;
}
function RadiusHealthOverview({routers,sessions}) {
 const [status,setStatus]=useState('All statuses');
 const online=routers.filter(router=>router.status==='Online').length;
 const active=sessions.filter(session=>session.status==='Active').length;
 const filtered=routers.filter(router=>status==='All statuses'||router.status.toLowerCase()===status.toLowerCase());
 return <section className="radius-health-overview">
  <div className="radius-heading"><span>⌁</span><div><h2>RADIUS Health</h2><p>Live router status and authentication trends across your tenants. Window: last 60 min.</p></div></div>
  <div className="radius-stats"><div><span>NAS Online</span><strong className="green-text">{online}</strong><small>of {routers.length}</small></div><div><span>NAS Offline</span><strong className="red-text">{routers.length-online}</strong></div><div><span>Active Sessions</span><strong className="blue-text">{active}</strong></div><div><span>Auth Accepts</span><strong>0</strong><small>0 rejects</small></div><div><span>Reject Rate</span><strong className="orange-text">0.0%</strong><small>best_effort</small></div></div>
  <section className="radius-table-panel"><div className="radius-table-title"><h3>Routers</h3><select value={status} onChange={event=>setStatus(event.target.value)}><option>All statuses</option><option>Online</option><option>Degraded</option><option>Offline</option></select></div><div className="radius-table"><div className="radius-table-head"><span>Router</span><span>Location</span><span>Status</span><span>Active</span><span>Reject Rate</span><span>Last seen</span><span>Note</span></div>{filtered.map(router=><div className="radius-table-row" key={router.id}><span><b>⌁ &nbsp;{router.ip}</b><small>{router.ip}</small></span><span>{router.location}</span><span><Badge tone={router.status==='Online'?'green':router.status==='Degraded'?'amber':'red'}>{router.status.toLowerCase()}</Badge></span><span>{router.clients||0}</span><span>0.0%</span><span>{router.status==='Online'?'Just now':'—'}</span><span className="radius-note">{router.status==='Online'?'healthy':'no recent activity'}</span></div>)}</div></section>
 </section>;
}
function RadiusLogsOverview({logs,sessions,onNotify}) {
 const [tab,setTab]=useState('Activity');
 const [query,setQuery]=useState('');
 const [reply,setReply]=useState('All replies');
 const filtered=logs.filter(log=>(reply==='All replies'||(reply==='Accepted'&&log.status==='Success')||(reply==='Rejected'&&log.status==='Rejected'))&&[log.user,log.router,log.ip,log.event].join(' ').toLowerCase().includes(query.toLowerCase()));
 const accepted=logs.filter(log=>log.status==='Success').length;
 const rejected=logs.filter(log=>log.status==='Rejected').length;
 return <section className="radius-logs-overview">
  <div className="radius-logs-title"><div><span><Icon name="monitoring"/></span><div><h2>RADIUS Logs</h2><p>Raw authentication and session activity from FreeRADIUS.</p></div></div><div><button className="outline" onClick={()=>onNotify('RADIUS logs refreshed.')}><Icon name="monitoring"/> Refresh</button></div></div>
  <div className="radius-log-tabs">{['Activity','Auth Logs','Sessions'].map(item=><button className={tab===item?'active':''} key={item} onClick={()=>setTab(item)}><Icon name={item==='Activity'?'monitoring':item==='Auth Logs'?'access':'network'}/>{item}</button>)}</div>
  <div className="radius-log-filters"><label><span><Icon name="clients"/>Username</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="guest_abc123"/></label><label><span><Icon name="access"/>Reply</span><select value={reply} onChange={event=>setReply(event.target.value)}><option>All replies</option><option>Accepted</option><option>Rejected</option></select></label><label><span><Icon name="network"/>NAS IP</span><input placeholder="10.0.0.1"/></label><label><span><Icon name="monitoring"/>Start</span><input type="datetime-local"/></label><label><span><Icon name="monitoring"/>End</span><input type="datetime-local"/></label><button className="primary" onClick={()=>onNotify('RADIUS log filters applied.')}><Icon name="settings"/>Apply</button></div>
  <div className="radius-log-stats"><div><span className="log-icon blue"><Icon name="monitoring"/></span><strong>{logs.length}</strong><small>Total Events</small></div><div><span className="log-icon green"><Icon name="access"/></span><strong>{accepted}</strong><small>Accepted</small></div><div><span className="log-icon red"><Icon name="support"/></span><strong>{rejected}</strong><small>Rejected</small></div><div><span className="log-icon blue"><Icon name="network"/></span><strong>{sessions.length}</strong><small>Sessions</small></div></div>
  <section className="radius-feed"><div className="radius-feed-title"><h3><Icon name="monitoring"/>{tab} Feed <b>{filtered.length}</b></h3><span><i/>Live</span></div>{filtered.length?filtered.map(log=><div className="radius-feed-row" key={log.id}><b><Icon name="clients"/>{log.user}</b><span><Icon name="access"/>{log.event}</span><span><Icon name="network"/>{log.router}</span><Badge tone={log.status==='Success'?'green':'red'}>{log.status}</Badge></div>):<div className="radius-log-empty">No RADIUS activity found.</div>}</section>
 </section>;
}
function AuditLogOverview({audit}) {
 const [query,setQuery]=useState('');
 const [action,setAction]=useState('All actions');
 const [entity,setEntity]=useState('All entities');
 const actions=Array.from(new Set(audit.map(item=>item.action.includes('generated')?'Create':item.action.includes('viewed')?'View':'Update')));
 const entities=Array.from(new Set(audit.map(item=>item.module)));
 const filtered=audit.filter(item=>(action==='All actions'||(action==='Create'&&item.action.includes('generated'))||(action==='View'&&item.action.includes('viewed'))||(action==='Update'&&item.action.includes('updated')))&&(entity==='All entities'||item.module===entity)&&[item.action,item.user,item.module].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="audit-overview">
  <div className="audit-title-row"><div className="audit-heading"><span className="audit-heading-icon"><Icon name="support"/></span><div><h2>Audit Log</h2><p>Track admin actions across your organization.</p></div></div><Badge>{audit.length} total</Badge></div>
  <div className="audit-stats"><div><span className="audit-stat-icon blue"><Icon name="support"/></span><strong>0</strong><small>Today</small></div><div><span className="audit-stat-icon purple"><Icon name="clients"/></span><strong>{new Set(audit.map(item=>item.user)).size}</strong><small>Actors</small></div><div><span className="audit-stat-icon green">＋</span><strong>{audit.filter(item=>item.action.includes('generated')).length}</strong><small>Creates</small></div><div><span className="audit-stat-icon red">▣</span><strong>0</strong><small>Deletes / Revokes</small></div></div>
  <div className="audit-filters"><label>Search<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="⌕ Actor, action, entity, metadata..."/></label><label>Action<select value={action} onChange={event=>setAction(event.target.value)}><option>All actions</option>{actions.map(item=><option key={item}>{item}</option>)}</select></label><label>Entity<select value={entity} onChange={event=>setEntity(event.target.value)}><option>All entities</option>{entities.map(item=><option key={item}>{item}</option>)}</select></label></div>
  <section className="audit-table-panel"><div className="audit-table-title"><h3><Icon name="support"/> Activity Log <b>{filtered.length}</b></h3><span><Icon name="settings"/> Newest first</span></div><div className="audit-table"><div className="audit-table-head"><span>ACTOR</span><span>ACTION</span><span>ENTITY</span><span>DETAILS</span></div>{filtered.map(item=><div className="audit-table-row" key={item.id}><span><Icon name="clients"/><b>{item.user}</b></span><span><Badge>{item.action}</Badge></span><span><Badge tone="blue">{item.module}</Badge></span><span>{item.action} · {item.module} configuration</span></div>)}</div></section>
 </section>;
}
function TicketsOverview({tickets,onNotify}) {
 const [status,setStatus]=useState('All');
 const [priority,setPriority]=useState('All');
 const [category,setCategory]=useState('All');
 const [query,setQuery]=useState('');
 const filtered=tickets.filter(ticket=>(status==='All'||ticket.status===status)&&(priority==='All'||ticket.priority===priority)&&(category==='All'||ticket.category===category)&&[ticket.id,ticket.subject,ticket.location].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="tickets-overview">
  <div className="tickets-title-row"><div className="tickets-heading"><span><Icon name="support"/></span><div><h2>Support Tickets</h2><p>Customer complaints and operations issues for your tenants.</p></div></div><button className="primary" onClick={()=>onNotify('New ticket creation is available in the demo.')}>＋ &nbsp;New Ticket</button></div>
  <section className="ticket-filters"><h3>Filters</h3><div><label>Status<select value={status} onChange={event=>setStatus(event.target.value)}><option>All</option><option>Open</option><option>In progress</option><option>Resolved</option></select></label><label>Priority<select value={priority} onChange={event=>setPriority(event.target.value)}><option>All</option><option>High</option><option>Medium</option><option>Low</option></select></label><label>Category<select value={category} onChange={event=>setCategory(event.target.value)}><option>All</option><option>Network</option><option>Access</option><option>Portal</option></select></label><label className="ticket-search">Search<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="⌕ ticket # or subject"/></label></div></section>
  <section className="tickets-table-panel"><div className="tickets-table"><div className="tickets-table-head"><span>Ticket</span><span>Subject</span><span>Category</span><span>Priority</span><span>Status</span><span>Loc.</span><span>Assigned</span></div>{filtered.map(ticket=><div className="tickets-table-row" key={ticket.id}><span className="ticket-id">{ticket.id}</span><b>{ticket.subject}</b><span>{ticket.category}</span><span><Badge tone={ticket.priority==='High'?'red':'blue'}>{ticket.priority.toLowerCase()}</Badge></span><span><Badge tone={ticket.status==='Open'?'blue':ticket.status==='Resolved'?'green':'gray'}>{ticket.status.toLowerCase()}</Badge></span><span>{ticket.location}</span><span>—</span></div>)}</div>{filtered.length===0&&<div className="ticket-empty">No tickets match the selected filters.</div>}</section>
 </section>;
}
function CommunicationsOverview() {
 const [tab,setTab]=useState('SMS');
 const sms=[{id:'SMS-01',recipient:'+91 98••• 4210',purpose:'OTP verification',message:'Your TheWiFy verification code is 482916.',status:'Sent'},{id:'SMS-02',recipient:'+91 99••• 1078',purpose:'Voucher delivery',message:'Your Guest Plus Wi-Fi voucher is ready.',status:'Sent'},{id:'SMS-03',recipient:'+91 97••• 8832',purpose:'Router alert',message:'Your location has a network service alert.',status:'Failed'}];
 const email=[{id:'EML-01',recipient:'aarav•••@example.demo',purpose:'Welcome email',message:'Welcome to Bluewave guest Wi-Fi.',status:'Sent'},{id:'EML-02',recipient:'diya•••@example.demo',purpose:'Voucher delivery',message:'Your guest access details are enclosed.',status:'Sent'},{id:'EML-03',recipient:'admin•••@bluewave.demo',purpose:'Incident report',message:'Your daily network incident summary.',status:'Failed'}];
 const [query,setQuery]=useState('');
 const rows=(tab==='SMS'?sms:email).filter(item=>[item.id,item.recipient,item.purpose,item.message].join(' ').toLowerCase().includes(query.toLowerCase()));
 const sent=(tab==='SMS'?sms:email).filter(item=>item.status==='Sent').length;
 const failed=(tab==='SMS'?sms:email).filter(item=>item.status==='Failed').length;
 return <section className="support-module communications-overview"><div className="support-title-row"><div><span className="support-title-icon"><Icon name="support"/></span><div><h2>Communications</h2><p>SMS and email send history scoped to your workspace.</p></div></div><Badge>{sms.length+email.length} entries</Badge></div><div className="communication-stats">{[['access',tab==='SMS'?sent:2,'SMS sent (24h)','green'],['support',tab==='SMS'?failed:0,'SMS failed (24h)','red'],['access',tab==='Email'?sent:0,'Email sent (24h)','green'],['support',tab==='Email'?failed:0,'Email failed (24h)','red']].map(([icon,value,label,tone])=><div key={label}><span className={`communication-icon ${tone}`}><Icon name={icon}/></span><strong>{value}</strong><small>{label}</small></div>)}</div><div className="communication-tabs"><button className={tab==='SMS'?'active':''} onClick={()=>setTab('SMS')}><Icon name="support"/>SMS</button><button className={tab==='Email'?'active':''} onClick={()=>setTab('Email')}><Icon name="support"/>Email</button></div><section className="communication-panel"><div className="communication-filters"><label>Search<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="⌕ Mask, message id..."/></label><label>Purpose<select><option>All purposes</option></select></label><label>Status<select><option>All statuses</option></select></label></div><h3><Icon name="support"/> {tab} Send Log <b>{rows.length}</b></h3><div className="communication-log">{rows.map(item=><div className="communication-row" key={item.id}><span>{item.id}</span><b>{item.recipient}</b><span>{item.purpose}</span><span>{item.message}</span><Badge tone={item.status==='Sent'?'green':'red'}>{item.status}</Badge></div>)}</div></section></section>;
}
function IncidentsOverview({tickets,routers,onNotify}) {
 const snapshots=[{scope:'org #101',offline:routers.filter(router=>router.status!=='Online').length},{scope:'org #101 / loc #62',offline:routers.filter(router=>router.status!=='Online').length},{scope:'org #101 / loc #63',offline:0}];
 return <section className="support-module incidents-overview"><div className="support-title-row"><div><span className="support-title-icon"><Icon name="support"/></span><div><h2>Daily Incident Reports</h2><p>Consolidated daily snapshots of tickets, RADIUS / SMS failures, and offline routers.</p></div></div><button className="outline" onClick={()=>onNotify('Incident snapshots regenerated for this demo.')}><Icon name="settings"/>Regenerate (super_admin)</button></div><div className="incident-filters"><label>Since (YYYY-MM-DD)<input type="date"/></label><label>Until (YYYY-MM-DD)<input type="date"/></label><button className="primary incident-apply"><Icon name="settings"/>Apply</button></div><section className="incident-table-panel"><h3><Icon name="support"/> Snapshots <b>{snapshots.length}</b></h3><div className="incident-table-head"><span>DATE</span><span>SCOPE</span><span>TICKETS</span><span>SLA</span><span>OFFLINE NAS</span><span>EMAIL FAILS</span><span>VIEW</span></div>{snapshots.map(snapshot=><div className="incident-row" key={snapshot.scope}><span>Snapshot</span><span>{snapshot.scope}</span><span>{tickets.length}</span><span>0</span><span><Badge tone={snapshot.offline?'red':'blue'}>{snapshot.offline}</Badge></span><span>0</span><button className="link-btn"><Icon name="support"/>View</button></div>)}</section></section>;
}
function NotificationsOverview() {
 const [enabled,setEnabled]=useState({created:true,updated:true,resolved:true,daily:true,offline:true,sla:true,email:true});
 const items=[['created','Ticket Created','New support ticket opened in your scope.'],['updated','Ticket Updated','Status, priority, or assignment changed.'],['resolved','Ticket Resolved','A ticket marked resolved.'],['daily','Daily Incident Report','Consolidated 24h summary email.'],['offline','Router Offline','A router stops reporting beyond the offline window.'],['sla','SLA Breach','An open ticket crosses its priority SLA deadline.']];
 return <section className="support-module notifications-overview"><div className="notifications-heading"><span className="support-title-icon"><Icon name="notifications"/></span><div><h2>Notification Preferences</h2><p>Choose which incident emails you receive. Tenant scope is enforced server-side.</p></div></div><section className="notification-panel"><h3><Icon name="settings"/> Global defaults <Badge>applies to all scopes</Badge></h3><div className="notification-grid">{items.map(([key,label,description])=><label key={key}><input type="checkbox" checked={enabled[key]} onChange={()=>setEnabled(current=>({...current,[key]:!current[key]}))}/><span><b>{label}</b><small>{description}</small></span></label>)}</div><label className="email-master"><input type="checkbox" checked={enabled.email} onChange={()=>setEnabled(current=>({...current,email:!current.email}))}/><b>Email enabled</b><span>Master switch — turn off to mute every notification at this scope.</span></label><button className="primary notification-save" onClick={()=>{}}>▣ &nbsp;Create preferences</button></section></section>;
}
const portalThemes=[
 {name:'Modern Dark',category:'General',accent:'#3b82f6',canvas:'#182640',card:'#243858',text:'#ffffff',muted:'#b7c8df',button:'#2563eb'},
 {name:'Clean Light',category:'General',accent:'#5b45e8',canvas:'#eef2f8',card:'#ffffff',text:'#182640',muted:'#71839e',button:'#5543d9'},
 {name:'Minimal',category:'General',accent:'#526174',canvas:'#f6f7f9',card:'#ffffff',text:'#1c2a42',muted:'#71839e',button:'#526174'},
 {name:'Hotel Luxury',category:'Hospitality',accent:'#b28a5a',canvas:'#262321',card:'#3a322b',text:'#fffaf3',muted:'#d3c4b2',button:'#b28a5a'}
];
function PortalBuilder({portalColour,portalColourInput,changePortalColour,onNotify}) {
 const [selectedTheme,setSelectedTheme]=useState('Clean Light');
 const [device,setDevice]=useState('desktop');
 const [activeTool,setActiveTool]=useState('themes');
 const [portalName,setPortalName]=useState('Sai Software Solutions');
 const [portalLogo,setPortalLogo]=useState('⌁');
 const [layers,setLayers]=useState({header:true,auth:true,terms:true});
 const [authMethods,setAuthMethods]=useState({otp:true,voucher:true,password:true,social:true,clickthrough:true});
 const [selectedAuth,setSelectedAuth]=useState('otp');
 const authenticationMethods=[
  {key:'otp',label:'Mobile OTP',description:'Verify guests with a one-time passcode.',icon:'support',status:'Recommended'},
  {key:'voucher',label:'Voucher code',description:'Use prepaid access codes for guest Wi-Fi.',icon:'access',status:'Enabled'},
  {key:'password',label:'Username & password',description:'Authenticate registered users securely.',icon:'clients',status:'Enabled'},
  {key:'social',label:'Social login',description:'Let guests sign in with a social identity.',icon:'portal',status:'Preview'},
  {key:'clickthrough',label:'Click-through access',description:'Allow access after accepting your terms.',icon:'dashboard',status:'Preview'}
 ];
 const activeAuthMethods=authenticationMethods.filter(method=>authMethods[method.key]);
 const theme=portalThemes.find(item=>item.name===selectedTheme)||portalThemes[1];
 const previewStyle={'--builder-canvas':theme.canvas,'--builder-card':theme.card,'--builder-text':theme.text,'--builder-muted':theme.muted,'--builder-accent':portalColour||theme.accent,'--builder-button-text':contrastText(portalColour||theme.button)};
 const toggleLayer=layer=>setLayers(current=>({...current,[layer]:!current[layer]}));
 const toggleAuth=key=>setAuthMethods(current=>{
  const next={...current,[key]:!current[key]};
  if(!next[key]&&selectedAuth===key){
   const fallback=authenticationMethods.find(method=>next[method.key]);
   if(fallback) setSelectedAuth(fallback.key);
  }
  return next;
 });
 const openPreview=()=>{
  const previewWindow=window.open('about:blank','_blank');
  if(!previewWindow){onNotify('Please allow pop-ups to open the portal preview.');return;}
  const safeName=portalName.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const safeLogo=portalLogo.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const methods=activeAuthMethods.map(method=>`<button class="method" data-method="${method.key}">${method.label}</button>`).join('');
  const formFields={otp:'<input placeholder="Enter mobile number" type="tel">',voucher:'<input placeholder="Enter voucher code">',password:'<input placeholder="Username"><input placeholder="Password" type="password">',social:'<p>Continue securely with your social account.</p>',clickthrough:'<p>Accept the terms below to connect.</p>'};
  const html=`<!doctype html><html><head><title>${safeName} · Wi-Fi</title><style>
  *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:${theme.canvas};font:14px Arial,sans-serif;color:${theme.text}}.card{width:min(390px,calc(100% - 32px));padding:34px 30px;border-radius:20px;background:${theme.card};box-shadow:0 20px 60px #0003;text-align:center}.logo{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 16px;border-radius:17px;background:${portalColour};color:${contrastText(portalColour)};font-size:27px;font-weight:700}.card h1{margin:0;font-size:23px}.muted{display:block;margin:8px 0 24px;color:${theme.muted}}.methods{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-bottom:14px}.method{border:1px solid #d5ddea;border-radius:20px;background:transparent;padding:8px 10px;color:${theme.text};cursor:pointer;font-size:11px}.method.active{background:${portalColour};border-color:${portalColour};color:${contrastText(portalColour)}}.form{display:grid;gap:9px}.form input{padding:12px;border:1px solid #d5ddea;border-radius:8px}.continue{border:0;border-radius:8px;padding:12px;background:${portalColour};color:${contrastText(portalColour)};font-weight:700;cursor:pointer}.terms{display:block;margin-top:18px;color:${theme.muted};font-size:11px}.message{min-height:18px;color:${theme.muted};font-size:11px;margin:12px 0 0}</style></head><body><main class="card">${layers.header?`<div class="logo">${safeLogo}</div><h1>${safeName}</h1><span class="muted">Connect in seconds</span>`:''}${layers.auth?(activeAuthMethods.length?`<div class="methods">${methods}</div><div class="form" id="form"></div>`:'<button class="continue" id="free">Connect Free</button>'):''}${layers.terms?'<label class="terms"><input type="checkbox" id="terms"> I agree to the Terms of Service and Usage Policy.</label>':''}<div class="message" id="message"></div></main><script>
  const methods=${JSON.stringify(activeAuthMethods.map(method=>({key:method.key,label:method.label,field:formFields[method.key]})))},form=document.getElementById('form'),message=document.getElementById('message');function select(method){document.querySelectorAll('.method').forEach(button=>button.classList.toggle('active',button.dataset.method===method.key));form.innerHTML=method.field+'<button class="continue">Continue</button>';form.querySelector('.continue').onclick=()=>message.textContent='This is a working preview of the '+method.label+' flow.'}document.querySelectorAll('.method').forEach(button=>button.onclick=()=>select(methods.find(method=>method.key===button.dataset.method)));if(methods.length)select(methods[0]);document.getElementById('free')?.addEventListener('click',()=>message.textContent='Free access preview selected.');<\/script></body></html>`;
  const previewUrl=URL.createObjectURL(new Blob([html],{type:'text/html'}));
  previewWindow.location.href=previewUrl;
  window.setTimeout(()=>URL.revokeObjectURL(previewUrl),60000);
 };
 return <section className="portal-builder">
  <div className="builder-topbar"><div><h2>Portal Builder</h2><span>Configure your guest Wi-Fi experience</span></div><div className="builder-actions"><Badge>LIVE PREVIEW</Badge><button className="outline" onClick={openPreview}>Preview</button><button className="outline" onClick={()=>onNotify('Portal draft saved locally.')}>Save Draft</button><button className="primary" onClick={()=>onNotify('Portal changes published in this demo only.')}>Save &amp; Publish</button></div></div>
  <div className="builder-flow"><span>FLOW</span><b>Prelogin</b><i>＋</i><strong>Login</strong><i>··</i><b>Agreement</b><i>··</i><b>Welcome</b></div>
  <div className="builder-workspace">
   <div className="builder-stage"><div className="device-switch" role="group" aria-label="Preview device"><button className={device==='mobile'?'active':''} aria-label="Mobile preview" onClick={()=>setDevice('mobile')}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/></svg></button><button className={device==='tablet'?'active':''} aria-label="Tablet preview" onClick={()=>setDevice('tablet')}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 18h2"/></svg></button><button className={device==='desktop'?'active':''} aria-label="Desktop preview" onClick={()=>setDevice('desktop')}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/></svg></button></div><div className={`builder-canvas device-${device}`} style={previewStyle}><div className="builder-portal-card">{layers.header&&<><div className="builder-wifi-mark">{portalLogo}</div><b>{portalName}</b><small>Connect in seconds</small></>}{layers.auth&&<div className="builder-preview-auth">{activeAuthMethods.length===0?<button type="button" className="builder-connect-free" onClick={()=>onNotify('Free portal access is a preview only.')}>Connect Free</button>:<><div className="builder-auth-methods">{activeAuthMethods.map(method=><button type="button" className={selectedAuth===method.key?'active':''} key={method.key} onClick={()=>setSelectedAuth(method.key)}>{method.label}</button>)}</div><div className="builder-auth-form">{selectedAuth==='otp'&&<input placeholder="Enter mobile number"/>}{selectedAuth==='voucher'&&<input placeholder="Enter voucher code"/>}{selectedAuth==='password'&&<><input placeholder="Username"/><input type="password" placeholder="Password"/></>}{selectedAuth==='social'&&<button type="button" onClick={()=>onNotify('Social login is a preview only.')}>Continue with social login</button>}{selectedAuth==='clickthrough'&&<p>Accept the terms below to connect.</p>}<button type="button" onClick={()=>onNotify('Portal sign-in is a preview only.')}>{selectedAuth==='clickthrough'?'Connect to Wi-Fi':'Continue'}</button></div></>}</div>}{layers.terms&&<label>□ I agree to the Terms of Service and Usage Policy.</label>}</div></div></div>
   <aside className="builder-tools"><button className={activeTool==='blocks'?'active':''} aria-label="Blocks" onClick={()=>setActiveTool('blocks')}><Icon name="dashboard"/></button><button className={activeTool==='layers'?'active':''} aria-label="Layers" onClick={()=>setActiveTool('layers')}><Icon name="layers"/></button><button className={activeTool==='themes'?'active':''} aria-label="Themes" onClick={()=>setActiveTool('themes')}><Icon name="portal"/></button><button className={activeTool==='settings'?'active':''} aria-label="Settings" onClick={()=>setActiveTool('settings')}><Icon name="settings"/></button></aside>
   <aside className="builder-themes">{activeTool==='themes'&&<><div className="builder-themes-head"><h3><Icon name="portal"/>Themes</h3><small>{portalThemes.length} presets</small></div><div className="theme-filters"><button className="active">All</button><button>General</button><button>Hospitality</button></div><div className="theme-grid">{portalThemes.map(item=><button type="button" className={`theme-card ${selectedTheme===item.name?'selected':''}`} key={item.name} onClick={()=>setSelectedTheme(item.name)} aria-pressed={selectedTheme===item.name}><span className="theme-thumbnail" style={{'--theme-canvas':item.canvas,'--theme-card':item.card,'--theme-accent':item.accent}}><i>WiFi</i></span><b>{item.name}</b><small>{item.category}</small></button>)}</div><div className="builder-custom-color"><label htmlFor="builder-color">Accent color</label><div><input id="builder-color" type="color" value={portalColour} onChange={event=>changePortalColour(event.target.value)}/><input aria-label="Builder accent hex" value={portalColourInput} onChange={event=>changePortalColour(event.target.value)} maxLength={7}/></div></div></>}
   {activeTool==='layers'&&<div className="builder-panel-content"><h3><Icon name="layers"/>Layers</h3><p>Choose which portal sections and authentication methods are visible.</p>{[['header','Header'],['auth','Auth methods'],['terms','Terms checkbox']].map(([key,label])=><label className="builder-layer-row" key={key}><span><Icon name={key==='header'?'portal':key==='auth'?'access':'dashboard'}/>{label}</span><input type="checkbox" checked={layers[key]} onChange={()=>toggleLayer(key)}/></label>)}<h4 className="builder-layer-subtitle">Authentication methods</h4><div className="builder-auth-list">{authenticationMethods.map(method=>   <label className={`builder-auth-card ${authMethods[method.key]?'selected':''}`} key={method.key} onClick={()=>authMethods[method.key]&&setSelectedAuth(method.key)}><span className="builder-auth-icon"><Icon name={method.icon}/></span><span className="builder-auth-copy"><b>{method.label}</b><small>{method.description}</small><em className={method.status==='Preview'?'preview':''}>{method.status}</em></span><input type="checkbox" checked={authMethods[method.key]} onChange={()=>toggleAuth(method.key)}/></label>)}</div></div>}
   {activeTool==='blocks'&&<div className="builder-panel-content"><h3><Icon name="dashboard"/>Blocks</h3><p>Add reusable portal sections to the current flow.</p>{['Welcome message','Sign-in form','Terms & conditions','Promotional banner'].map(block=><button className="builder-block-row" key={block} onClick={()=>onNotify(`${block} block selected for editing.`)}>{block}<span>＋</span></button>)}</div>}
   {activeTool==='settings'&&<div className="builder-panel-content"><h3><Icon name="settings"/>Settings</h3><p>Adjust your portal identity.</p><label className="builder-setting-field">Logo symbol<input value={portalLogo} maxLength={2} onChange={event=>setPortalLogo(event.target.value)}/></label><label className="builder-setting-field">Portal name<input value={portalName} onChange={event=>setPortalName(event.target.value)}/></label><button className="primary builder-save-settings" onClick={()=>onNotify('Portal identity updated in the preview.')}>Apply settings</button></div>}
   </aside>
  </div>
 </section>;
}
function DataTable({rows,columns,onAction,search,empty='No records found.'}) { const [sort,setSort]=useState('');
 const sorted=useMemo(()=>{const a=[...rows];
 if(sort) a.sort((x,y)=>String(x[sort]??'').localeCompare(String(y[sort]??'')));
 return a;
},[rows,sort]);
 const visible=sorted.filter(r=>Object.values(r).join(' ').toLowerCase().includes(search.toLowerCase()));
 return <div className="table-wrap">
<table>
<thead>
<tr>{columns.map(c=>
<th key={c.key} onClick={()=>setSort(c.key)}>{c.label}{sort===c.key?' ↕':''}</th>)}{onAction&&<th>Actions</th>}</tr>
</thead>
<tbody>{visible.map((r,i)=>
<tr key={r.id||i}>{columns.map(c=>
<td key={c.key}>{c.render?c.render(r[c.key],r):r[c.key]}</td>)}{onAction&&<td>
<button className="link-btn" onClick={()=>onAction(r)}>View details</button>
</td>}</tr>)}</tbody>
</table>{visible.length===0&&<div className="empty">{empty}</div>}</div>;
 }
function App(){
 const [role,setRole]=useState('MSP');
 const [entered,setEntered]=useState(false);
 const [loginUsername,setLoginUsername]=useState('');
 const [loginPassword,setLoginPassword]=useState('');
 const [loginError,setLoginError]=useState('');
 const [termsAccepted,setTermsAccepted]=useState(false);
 const [showPassword,setShowPassword]=useState(false);
 const [section,setSection]=useState('Dashboard');
 const [page,setPage]=useState('Overview');
 const [expanded,setExpanded]=useState('Dashboard');
 const [data,setData]=useState(clone);
 const [search,setSearch]=useState('');
 const [filter,setFilter]=useState('All');
 const [modal,setModal]=useState(null);
 const [toast,setToast]=useState('');
 const [selected,setSelected]=useState(null);
 const [period,setPeriod]=useState('Last 30 days');
 const [portalColour,setPortalColour]=useState('#2563eb');
 const [portalColourInput,setPortalColourInput]=useState('#2563eb');
 const validPortalColour=/^#[0-9a-f]{6}$/i.test(portalColourInput);

 const changePortalColour=(value)=>{
  setPortalColourInput(value);
  if(/^#[0-9a-f]{6}$/i.test(value)) setPortalColour(value.toLowerCase());
 };

 const handleLogin=(event)=>{
  event.preventDefault();
  if(!termsAccepted){
   setLoginError('Please accept the Terms of Service, Privacy Policy and Cookie Policy.');
   return;
  }
  const matchedRole=Object.keys(demoCredentials).find(profileRole=>{
   const credentials=demoCredentials[profileRole];
   return loginUsername.trim().toLowerCase()===credentials.username && loginPassword===credentials.password;
  });
  if(matchedRole){
   setRole(matchedRole);
   setLoginError('');
   setEntered(true);
   return;
  }
  setLoginError('The username or password is incorrect for this profile.');
 };

 const profile=role==='MSP'?mspProfile:clientProfile;
 const nav=role==='MSP'?moduleNav:clientNav;
 const firstName=profile.username.split(' ')[0];
 const currentTime=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
 const quickActions=role==='MSP'?[['Manage Tiers','clients','Clients','Tiers'],['View Clients','clients','Clients','All Clients'],['Add Location','network','Network','Locations'],['Add Router','network','Network','Routers'],['View Analytics','monitoring','Monitoring','Analytics'],['Manage Vouchers','access','Access','Vouchers']]:[['View Locations','network','Network','Locations'],['Check Routers','network','Network','Routers'],['Manage Vouchers','access','Access','Vouchers'],['View Guests','clients','Monitoring','Guests'],['View Analytics','monitoring','Monitoring','Analytics'],['Open Tickets','support','Support','Tickets']];

 const notify=(msg)=>{setToast(msg);
setTimeout(()=>setToast(''),2600)};

 const go=(m,p)=>{setSection(m);
setPage(p);
setExpanded(m);
setSearch('');
setFilter('All');
setSelected(null);
};

 const update=(key,rows)=>setData(d=>({...d,[key]:rows}));

 const addRecord=()=>{if(!modal)return;
 const {key,values}=modal;
 const rows=data[key]||[];
 const record={id:`DEMO-${Math.floor(1000+Math.random()*8999)}`,...values};
 update(key,[record,...rows]);
setModal(null);
notify('Demo record added to this session.');
};

 const decide=(row,status)=>{update('approvals',data.approvals.map(x=>x.id===row.id?{...x,status}:x));
notify(`Request marked ${status.toLowerCase()} (demo only).`);
};

 const actionFor=(key,row)=>{setSelected(row);
setModal({type:'detail',key,row});
};

 const countOnline=data.routers.filter(x=>x.status==='Online').length;
 const countOffline=data.routers.filter(x=>x.status==='Offline').length;
 const activeGuests=data.guests.filter(x=>x.status==='Active').length;
 const activeSessions=data.sessions.filter(x=>x.status==='Active').length;

 const mapKey={'All Clients':'clients','Locations':'locations','Routers':'routers','Plans':'plans','Vouchers':'vouchers','Guests':'guests','Sessions':'sessions','Tickets':'tickets','Approvals':'approvals','Tiers':'tiers','User Groups':'groups','Payments':'payments','Ads':'ads','Notifications':'notifications','RADIUS Logs':'logs','Audit Logs':'audit'};

 const key=mapKey[page];

 const tableConfig={
  'All Clients':[['id','Client ID'],['name','Organisation'],['contact','Contact'],['tier','Tier'],['locations','Locations'],['routers','Routers'],['status','Status']],
  'Locations':[['id','Location ID'],['name','Location'],['city','City'],['address','Address'],['routers','Routers'],['status','Status']],
  'Routers':[['id','Router ID'],['name','Router'],['ip','IP address'],['location','Location'],['model','Vendor'],['status','Status'],['uptime','Uptime']],
  'Plans':[['id','Plan ID'],['name','Plan'],['type','Type'],['duration','Duration'],['speed','Speed'],['data','Data limit'],['price','Price'],['status','Status']],
  'Vouchers':[['id','Batch / ID'],['code','Voucher code'],['plan','Plan'],['created','Created'],['expires','Expires'],['status','Status']],
  'Guests':[['id','Guest ID'],['name','Guest'],['email','Email'],['location','Location'],['plan','Plan'],['usage','Usage'],['status','Status']],
  'Sessions':[['id','Session ID'],['guest','Guest'],['device','Device'],['ip','IP address'],['location','Location'],['duration','Duration'],['usage','Usage'],['status','Status']],
  'Tickets':[['id','Ticket ID'],['subject','Subject'],['category','Category'],['priority','Priority'],['location','Location'],['created','Created'],['status','Status']],
  'Approvals':[['id','Request ID'],['name','Client'],['contact','Contact'],['email','Email'],['requested','Requested'],['status','Status']],
  'Tiers':[['id','Tier ID'],['name','Tier'],['clients','Clients'],['monthly','Monthly price'],['status','Status']],
  'User Groups':[['id','Group ID'],['name','Group'],['members','Members'],['description','Description']],
  'Payments':[['id','Payment ID'],['client','Client'],['invoice','Invoice'],['amount','Amount'],['date','Date'],['status','Status']],
  'Ads':[['id','Ad ID'],['name','Campaign'],['placement','Placement'],['impressions','Impressions'],['status','Status']],
  'Notifications':[['id','Alert ID'],['title','Alert'],['message','Description'],['time','Time'],['severity','Severity'],['status','Status']],
  'RADIUS Logs':[['id','Log ID'],['event','Event'],['user','User'],['router','Router'],['ip','IP address'],['time','Time'],['status','Status']],
  'Audit Logs':[['id','Log ID'],['action','Activity'],['user','User'],['module','Module'],['time','Time']]
 };

 const columns=(tableConfig[page]||[]).map(([k,label])=>({key:k,label,render:(v)=> k==='status'||k==='severity'||k==='priority'?<Badge>{v}</Badge>:v}));

 const addConfig={'Locations':{key:'locations',fields:['name','city','address']},'Routers':{key:'routers',fields:['name','ip','location','model']},'Plans':{key:'plans',fields:['name','type','duration','speed','data','price']},'Tickets':{key:'tickets',fields:['subject','category','priority','location']},'User Groups':{key:'groups',fields:['name','members','description']},'Ads':{key:'ads',fields:['name','placement']}};

 const openAdd=()=>{if(page==='Routers'){
 setModal({type:'router-add',key:'routers'});
 return;
}
 if(page==='Plans'){
  setModal({type:'plan-add',key:'plans'});
  return;
 }
 const c=addConfig[page];
 if(!c){notify('This screen is a read-only demo preview.');
return;
} setModal({type:'add',key:c.key,fields:c.fields});
};

 const filteredRows=(key?data[key]||[]:[]).filter(r=>role==='CLIENT'?(!r.client||r.client==='Bluewave Hospitality'):true);

 const renderTable=()=>{let rows=filteredRows;
 if(filter!=='All')rows=rows.filter(r=>String(r.status||r.severity||'').toLowerCase()===filter.toLowerCase());
 return <DataTable rows={rows} columns={columns} search={search} onAction={r=>actionFor(key,r)}/>;
};

 const cardTitle=titles[page]||page;

 if(!entered)return <div className="login-screen">
 <div className="login-layout">
 <div className="login-brand-header">
<WifiMark/>
 <div className="brand-word">TheWiFy</div>
 <p className="login-subtitle">Secure access for MSP, client and location<br/>administrators</p>
 </div>
 <div className="login-card">
<form className="login-form" onSubmit={handleLogin}>
<label className="login-field">Username
 <span className="login-input-wrap"><span className="login-input-icon" aria-hidden="true"><LoginGlyph type="mail"/></span><input type="text" autoComplete="username" value={loginUsername} onChange={event=>{setLoginUsername(event.target.value);setLoginError('');}} placeholder="Enter username" required/></span>
</label>
 <label className="login-field"><span className="password-label"><span>Password</span><button type="button" className="forgot-password" onClick={()=>setLoginError('Password recovery is not available in demo mode.')}>Forgot password?</button></span>
 <span className="login-input-wrap"><span className="login-input-icon" aria-hidden="true"><LoginGlyph type="lock"/></span><input type={showPassword?'text':'password'} autoComplete="current-password" value={loginPassword} onChange={event=>{setLoginPassword(event.target.value);setLoginError('');}} placeholder="Enter your password" required/><button type="button" className="login-input-action" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(value=>!value)}><LoginGlyph type="eye"/></button></span>
</label>
 <label className="terms-check"><input type="checkbox" checked={termsAccepted} onChange={event=>{setTermsAccepted(event.target.checked);setLoginError('');}}/><span>I have read and accept the <a href="#terms" onClick={event=>event.preventDefault()}>Terms of Service</a>, <a href="#privacy" onClick={event=>event.preventDefault()}>Privacy Policy</a>,<br/> and <a href="#cookies" onClick={event=>event.preventDefault()}>Cookie Policy</a>.</span></label>
{loginError&&<p className="login-error" role="alert">{loginError}</p>}
 <button className="login-submit" type="submit">Sign In
</button>
</form>
 <small className="login-foot">Authorised users only. Login activity may be monitored for<br/>security and audit purposes.</small>
</div>
 </div>
</div>;

 return <div className="app-shell">
<aside className="sidebar">
<div className="side-brand">
<WifiMark small/>
<div>
<b>TheWiFy</b>
<small>ADMIN CONSOLE</small>
</div>
<span className="collapse">◧</span>
</div>
<div className="workspace">
<small>WORKSPACE</small>
<b>{profile.name}</b>
<span>{role}</span>
</div>
<button className="org-switch" onClick={()=>notify('Only one demo organisation is configured.')}>◈ &nbsp;
 {profile.name} <span>⌄</span>
</button>
<div className="side-nav">{nav.map(group=>
<div key={group.name}>
<button className={`nav-group ${section===group.name?'active':''}`} onClick={()=>{
 const isOpen=expanded===group.name;
 setExpanded(isOpen?'':group.name);
 if(!isOpen)go(group.name,group.items[0]);
}}>
<Icon name={group.icon}/>
<span>{group.name}</span>{group.name==='Monitoring'&&<i/>}<em className={`nav-chevron ${expanded===group.name?'open':''}`} aria-hidden="true"/>
</button>{expanded===group.name&&<div className="sub-nav">{group.items.map(item=>
<button key={item} className={page===item?'current':''} onClick={()=>go(group.name,item)}><Icon name={submoduleIcons[item]||group.icon}/><span>{item}</span></button>)}</div>}</div>)}</div>
<div className="side-bottom">
<div className="avatar">{profile.name[0]}</div>
<div>
<b>{profile.username}</b>
<small>{profile.code}</small>
</div>
<button onClick={()=>{setEntered(false);
setSection('Dashboard');
setPage('Overview');
}}>⇥</button>
</div>
</aside>
 <main className="main">
<header className="topbar">
<div className="crumb">
<span>Home</span>
<b>›</b>
<strong>{page}</strong>
<Badge>DEMO</Badge>
</div>
<div className="top-actions">
<label className="global-search">⌕ <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
<kbd>Ctrl K</kbd>
</label>
<button className="icon-btn" aria-label="Notifications" onClick={()=>go('Support','Notifications')}><Icon name="notifications"/></button>
<button className="icon-btn" onClick={()=>document.body.classList.toggle('compact')}>☼</button>
{page!=='Locations'&&<button className="primary create-btn" onClick={openAdd}>＋ Create</button>}
<div className="user-chip">
<b>{profile.username}</b>
<small>{role==='MSP'?'org admin':'client admin'}</small>
</div>
<div className="avatar top-avatar">{profile.name[0]}</div>
</div>
</header>
 <div className="content">
{!['Locations','Routers','Plans','Vouchers','Payments','Portal Studio','Ad Marketplace','AI Ads','Guest Feedback','Guests','Analytics','Sessions','RADIUS Health','RADIUS Logs','Audit Logs','Tickets','Communications','Incidents','Notifications'].includes(page)&&<div className="page-head">
<div>
<div className="eyebrow">{section.toUpperCase()} <span>/</span> DEMO WORKSPACE</div>
<h1>{cardTitle}</h1>
<p>{descriptions[page]||'Explore this module using prepared sample records and simulated interactions.'}</p>
</div>
<div className="head-right">
<Badge>DEMO DATA</Badge>
<button className="outline" onClick={()=>notify('Demo snapshot refreshed. No live data is fetched.')}>⟳ &nbsp;
 Refresh</button>
</div>
</div>}
 {page==='Overview'?<>
<div className="welcome-banner">
<div className="welcome-icon">▦</div>
<div>
<h2>Good {new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'}, {firstName}!</h2>
<p>{profile.code} &nbsp;
·&nbsp;
 {role==='MSP'&&'1 client · '}{data.locations.length} locations &nbsp;
·&nbsp;
 {data.routers.length} routers</p>
</div>
</div>
<div className="metrics-grid">
<Metric label={role==='MSP'?'Monthly Guests':'Active Guests'} value={role==='MSP'?'1,369':activeGuests} sub={role==='MSP'?'Last 30 days':'Currently connected'} icon="♙" change={role==='MSP'?'↑ 12.8%':'LIVE'}/>
<Metric label="Active Users" value={activeSessions} sub="Online right now" icon="⌁" change="DEMO"/>
<Metric label="Data Today" value={role==='MSP'?'28.6 GB':'9.4 GB'} sub={role==='MSP'?'84.2 GB this month':'31.8 GB this month'} icon="▤" change={role==='MSP'?'↑ 8.4%':'DEMO'}/>
<Metric label="Network" value={`${countOnline} / ${data.routers.length}`} sub={`${countOffline} offline · ${data.routers.length} total`} icon="⌁" change=""/>
</div>
<section className="panel quick-panel">
<div className="panel-head">
<h3>Quick Actions</h3>
<span className="muted">{role==='MSP'?'Frequently used tasks':'Common network tasks'}</span>
</div>
<div className="quick-grid">{quickActions.map(([label,icon,m,p])=>
<button className="quick-action" key={label} onClick={()=>go(m,p)}>
<Icon name={icon}/>
<b>{label}</b>
<small>{p==='Locations'?(role==='MSP'?'Register a new site quickly':'Review your service locations'):p==='Routers'?'Review network devices':`Open ${p.toLowerCase()}`}</small>
</button>)}</div>
</section>
<div className="dashboard-grid">
<section className="panel health-panel">
<div className="panel-head">
<h3>Network Health</h3>
<Badge>DEMO SNAPSHOT</Badge>
</div>
<div className="health-body">
<div className="donut">
<div>
<b>{Math.round(countOnline/data.routers.length*100)}%</b>
<small>online</small>
</div>
</div>
<div className="health-bars">{[['Online',countOnline,'green'],['Degraded',data.routers.filter(r=>r.status==='Degraded').length,'amber'],['Offline',countOffline,'red']].map(([l,n,c])=>
<div className="health-row" key={l}>
<div>
<span>{l}</span>
<b>{n}</b>
</div>
<div className="track">
<i className={c} style={{width:`${n/data.routers.length*100}%`}}/>
</div>
</div>)}<button className="link-btn" onClick={()=>go('Monitoring','RADIUS Health')}>View device health →</button>
</div>
</div>
</section>
<section className="panel activity-panel">
<div className="panel-head">
<h3>Activity Feed</h3>
<span className="live-dot">● Demo snapshot</span>
</div>{data.activity.map((a,i)=>
<div className="activity" key={i}>
<span className={`activity-icon ${a.kind}`}>•</span>
<div>
<b>{a.title}</b>
<p>{a.detail}</p>
</div>
</div>)}</section>
</div>
<div className="dashboard-grid">
<Chart title="Guest activity"/>
<section className="panel">
<div className="panel-head">
<h3>Location summary</h3>
<button className="link-btn" onClick={()=>go('Network','Locations')}>View all →</button>
</div>
<div className="location-list">{data.locations.slice(0,4).map(l=>
<div key={l.id}>
<span className="location-pin">⌖</span>
<div>
<b>{l.name}</b>
<small>{l.city} · {l.routers} routers</small>
</div>
<strong>{l.guests} <small>guests</small>
</strong>
</div>)}</div>
</section>
</div>
</>:null}
 {page==='Approvals'?<section className="panel">
<div className="panel-head">
<div>
<h3>Pending client requests</h3>
<p>Approve or reject the sample onboarding request.</p>
</div>
<Badge>SIMULATED ACTIONS</Badge>
</div>{data.approvals.map(r=>
<div className="approval-card" key={r.id}>
<div className="client-avatar">{r.name[0]}</div>
<div className="approval-info">
<b>{r.name}</b>
<p>{r.contact} · {r.email}</p>
<small>Requested {r.requested}</small>
</div>
<Badge>{r.status}</Badge>
<div className="approval-actions">
<button className="outline" onClick={()=>decide(r,'Rejected')}>Reject</button>
<button className="primary" onClick={()=>decide(r,'Approved')}>Approve</button>
</div>
</div>)}</section>:null}
 {page==='Locations'?<LocationsOverview locations={data.locations} routers={data.routers} sessions={data.sessions}/>:null}
 {page==='Routers'?<RoutersOverview routers={data.routers} locations={data.locations} sessions={data.sessions} onAdd={openAdd} onDetails={actionFor}/>:null}
 {page==='Plans'?<PlansOverview plans={data.plans} onAdd={openAdd} onDetails={actionFor}/>:null}
 {page==='Vouchers'?<VouchersOverview vouchers={data.vouchers} onDetails={actionFor} onGenerate={action=>notify(`${action} is simulated in this demo.`)}/>:null}
 {page==='Payments'?<PaymentsOverview payments={data.payments} onDetails={actionFor} onNotify={notify}/>:null}
 {page==='Automation'?<section className="panel">
<div className="panel-head">
<h3>Client onboarding workflow</h3>
<Badge>PREVIEW</Badge>
</div>
<div className="workflow">{['Client invitation','Organisation details','Tier assignment','Location setup','Router registration','Client activated'].map((x,i)=>
<div className="workflow-step" key={x}>
<span>{i+1}</span>
<b>{x}</b>
<small>{i<3?'Completed':'Pending demo step'}</small>
</div>)}</div>
<button className="primary" onClick={()=>notify('Workflow preview started. No invitations or external actions are sent.')}>Preview workflow</button>
</section>:null}
 {page==='Analytics'?<div className="analytics-grid">
<Chart title="Guest activity trend"/>
<Chart title="Data consumption trend"/>
<section className="panel">
<div className="panel-head">
<h3>Usage breakdown</h3>
<Badge>DEMO</Badge>
</div>{[['Unique guests','1,084'],['Returning guests','285'],['Total sessions','2,416'],['Data consumed','84.2 GB']].map(x=>
<div className="usage-row" key={x[0]}>
<span>{x[0]}</span>
<b>{x[1]}</b>
</div>)}</section>
</div>:null}
 {page==='RADIUS Health'?<RadiusHealthOverview routers={data.routers} sessions={data.sessions}/>:null}
 {page==='RADIUS Logs'?<RadiusLogsOverview logs={data.logs} sessions={data.sessions} onNotify={notify}/>:null}
 {page==='Audit Logs'?<AuditLogOverview audit={data.audit}/>:null}
 {page==='Tickets'?<TicketsOverview tickets={data.tickets} onNotify={notify}/>:null}
 {page==='Communications'?<CommunicationsOverview/>:null}
 {page==='Incidents'?<IncidentsOverview tickets={data.tickets} routers={data.routers} onNotify={notify}/>:null}
 {page==='Notifications'?<NotificationsOverview/>:null}
 {page==='Permissions'?<section className="panel">
<div className="panel-head">
<h3>Client feature permissions</h3>
<Badge>LOCAL PREVIEW</Badge>
</div>{['Dashboard access','Manage locations','Manage routers','Create plans','Generate vouchers','View payments','Manage portal','View analytics','Raise support tickets','Manage users'].map((x,i)=>
<div className="permission-row" key={x}>
<span>{x}</span>
<label className="switch">
<input type="checkbox" defaultChecked={![2,5].includes(i)}/>
<i/>
</label>
</div>)}<button className="primary" onClick={()=>notify('Permission preferences updated in this page only.')}>Save permissions</button>
</section>:null}
 {page==='Portal Studio'?<PortalBuilder portalColour={portalColour} portalColourInput={portalColourInput} changePortalColour={changePortalColour} onNotify={notify}/>:null}
 {page==='Ad Marketplace'?<AdMarketplaceOverview ads={data.ads} onNotify={notify}/>:null}
 {page==='AI Ads'?<AIAdsOverview ads={data.ads} onNotify={notify}/>:null}
 {page==='Guest Feedback'?<GuestFeedbackOverview/>:null}
 {page==='Guests'?<GuestsOverview guests={data.guests} onNotify={notify}/>:null}
 {page==='Analytics'?<AnalyticsOverview guests={data.guests} sessions={data.sessions} locations={data.locations} onNotify={notify}/>:null}
 {page==='Sessions'?<SessionsOverview sessions={data.sessions} onNotify={notify}/>:null}
 {page==='Authentication Types'?<section className="panel">
<div className="panel-head">
<h3>Available authentication methods</h3>
<Badge>CONFIGURATION PREVIEW</Badge>
</div>{['Mobile OTP','Voucher code','Username & password','Social login','Click-through access'].map((x,i)=>
<div className="permission-row" key={x}>
<div>
<b>{x}</b>
<small className="block-muted">{['Verify guest using a one-time passcode.','Allow guests to enter a prepaid voucher.','Authenticate registered users.','Sign in using a supported social identity.','Allow access after accepting terms.'][i]}</small>
</div>
<Badge tone={i<3?'green':'blue'}>{i<3?'Enabled':'Preview'}</Badge>
</div>)}</section>:null}
 {page==='Communications'?<section className="panel">
<div className="panel-head">
<h3>Communication centre</h3>
<Badge>DELIVERY DISABLED</Badge>
</div>
<div className="notice">SMS and email delivery are not connected. You can preview message templates, but sending is disabled.</div>
<div className="field-grid">
<label className="field">Channel<select>
<option>Email</option>
<option>SMS</option>
</select>
</label>
<label className="field">Template<select>
<option>Router offline alert</option>
<option>Ticket update</option>
<option>Welcome message</option>
</select>
</label>
<label className="field wide">Message<textarea defaultValue="Hello, this is a sample notification from TheWiFy demo console."/>
</label>
</div>
<button className="outline" onClick={()=>notify('Message preview ready. No message was sent.')}>Preview message</button>
</section>:null}
 {page==='Incidents'?<section className="panel">
<div className="panel-head">
<h3>Incident overview</h3>
<Badge>DEMO INCIDENTS</Badge>
</div>
<div className="incident-cards">
<div>
<Badge tone="red">Critical</Badge>
<h2>1</h2>
<p>Router unavailable</p>
</div>
<div>
<Badge tone="amber">Warning</Badge>
<h2>2</h2>
<p>Service degradation</p>
</div>
<div>
<Badge tone="green">Resolved</Badge>
<h2>4</h2>
<p>Resolved incidents</p>
</div>
</div>
<DataTable rows={[{id:'INC-501',title:'Airport Lounge router offline',source:'BW-AIR-AP-01',time:'12 Dec 2026 14:05',status:'Open'},{id:'INC-502',title:'High latency detected',source:'BW-CONV-AP-02',time:'12 Dec 2026 12:40',status:'In progress'},{id:'INC-503',title:'Voucher threshold warning',source:'Access service',time:'11 Dec 2026 16:10',status:'Resolved'}]} search={search} columns={[{key:'id',label:'Incident ID'},{key:'title',label:'Incident'},{key:'source',label:'Source'},{key:'time',label:'Time'},{key:'status',label:'Status',render:v=>
<Badge>{v}</Badge>}]}/>
</section>:null}
 {page==='Users'?<UsersOverview onNotify={notify}/>:null}
 {page==='General'?<GeneralSettingsOverview onNotify={notify}/>:null}
 {page==='Feature Management'?<section className="panel">
<div className="panel-head">
<h3>Client alert features</h3>
<Badge>SIMULATED</Badge>
</div>{['Router offline alerts','Ticket email triggers','Voucher threshold alerts','Service maintenance notices','Daily usage summary'].map((x,i)=>
<div className="permission-row" key={x}>
<span>{x}</span>
<label className="switch">
<input type="checkbox" defaultChecked={i!==3}/>
<i/>
</label>
</div>)}<button className="primary" onClick={()=>notify('Alert preferences updated locally.')}>Save preferences</button>
</section>:null}
 {page==='Templates'?<section className="panel">
<div className="panel-head">
<h3>{page==='Templates'?'Saved portal templates':'Available advertising placements'}</h3>
<Badge>DEMO CATALOGUE</Badge>
</div>
<div className="template-grid">{(page==='Templates'?['Modern Welcome','Hotel Minimal','Retail Promotion']:['Login page banner','Post-login offer','Location-based promotion']).map((x,i)=>
<div className="template-card" key={x}>
<div className={`template-art art-${i}`}>
<b>{page==='Templates'?'WELCOME':'PROMO'}</b>
<span>{x}</span>
</div>
<h4>{x}</h4>
<p>{page==='Templates'?'Reusable captive portal design':'Sample placement inventory'}</p>
<button className="outline" onClick={()=>notify(`${x} preview opened.`)}>Preview</button>
</div>)}</div>
</section>:null}
 {page==='Settings' || ['Organisations','Branding','Profile','Security','Integrations'].includes(page)?<section className="panel">
<div className="panel-head">
<h3>{cardTitle}</h3>
<Badge>LOCAL PREVIEW</Badge>
</div>
<div className="settings-grid">{(page==='Users'?['Kiran Rao','Network Admin','Support Agent']:page==='Integrations'?['RADIUS','Payment gateway','Email provider','SMS provider','Analytics']:['Organisation name','Contact email','Support phone','Timezone','Default language','Primary colour']).map((x,i)=>
<label className="field" key={x}>{x}<input defaultValue={page==='Users'?['admin@thewify.demo','network@thewify.demo','support@thewify.demo'][i]:page==='Integrations'?'Not connected':['Bluewave Hospitality','admin@bluewave.demo','+91 90000 00000','Asia/Kolkata','English','#2563eb'][i]}/>
</label>)}</div>
<button className="primary" onClick={()=>notify('Settings saved locally for this demo session.')}>Save changes</button>
</section>:null}
 {page!=='Locations'&&page!=='Routers'&&page!=='Plans'&&page!=='Vouchers'&&page!=='Payments'&&page!=='Ad Marketplace'&&page!=='Guests'&&page!=='Analytics'&&page!=='Sessions'&&page!=='RADIUS Health'&&page!=='RADIUS Logs'&&page!=='Audit Logs'&&page!=='Tickets'&&page!=='Communications'&&page!=='Incidents'&&page!=='Notifications'&&key&&tableConfig[page]?<section className="panel data-panel">
<div className="panel-head">
<div>
<h3>{page} records</h3>
<p>{filteredRows.length} sample records available</p>
</div>
<div className="table-tools">
<select value={filter} onChange={e=>setFilter(e.target.value)}>
<option>All</option>{['Active','Inactive','Online','Offline','Degraded','Pending','Approved','Rejected','Open','In progress','Resolved','Expired','Disabled','Paid','Unread','Read'].map(x=>
<option key={x}>{x}</option>)}</select>{addConfig[page]&&<button className="primary" onClick={openAdd}>＋ Add {page==='Locations'?'location':page==='Routers'?'router':page==='Plans'?'plan':page==='Tickets'?'ticket':page==='Ads'?'ad':'group'}</button>}</div>
</div>{renderTable()}</section>:null}
 <footer className="footer">
<span>© 2026 TheWiFy Technologies</span>
<span>Static Demo Environment · Sample data only</span>
</footer>
</div>
</main>
 {toast&&<div className="toast">✓ &nbsp;
 {toast}</div>}
 {modal&&<div className="modal-backdrop" onClick={()=>setModal(null)}>
<div className={`modal ${modal.type==='router-add'?'router-modal':modal.type==='plan-add'?'plan-modal':''}`} onClick={e=>e.stopPropagation()}>
<div className="modal-head">
<div>
<h3>{modal.type==='detail'?'Record details':modal.type==='router-add'?'Add Router':modal.type==='plan-add'?'Create New Plan':`Add ${page}`}</h3>
<p>{modal.type==='detail'?'Sample record · Demo data':modal.type==='router-add'?'Configure a router for this demo location.':modal.type==='plan-add'?'Define a new Wi-Fi access plan with speed limits and expiry settings.':'This record is added to the current browser session only.'}</p>
</div>
<button onClick={()=>setModal(null)}>✕</button>
</div>{modal.type==='router-add'?<RouterCreateForm locations={data.locations} onCancel={()=>setModal(null)} onSubmit={values=>addRecordWith(values)} onNotify={notify}/>:modal.type==='plan-add'?<PlanCreateForm onCancel={()=>setModal(null)} onSubmit={values=>addRecordWith(values)}/>:modal.type==='detail'?<>
<div className="detail-list">{Object.entries(modal.row).map(([k,v])=>
<div key={k}>
<small>{k.replace(/([A-Z])/g,' $1')}</small>
<b>{String(v)}</b>
</div>)}</div>
<div className="modal-actions">
<button className="outline" onClick={()=>setModal(null)}>Close</button>{modal.key==='tickets'&&<button className="primary" onClick={()=>{update('tickets',data.tickets.map(x=>x.id===modal.row.id?{...x,status:'In progress'}:x));
setModal(null);
notify('Ticket status updated locally.')}}>Mark in progress</button>}{modal.key==='notifications'&&<button className="primary" onClick={()=>{update('notifications',data.notifications.map(x=>x.id===modal.row.id?{...x,status:'Read'}:x));
setModal(null);
notify('Alert marked as read.')}}>Mark as read</button>}</div>
</>:<>
<div className="field-grid">{modal.fields.map(f=>
<label className="field" key={f}>{f.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())}<input id={`field-${f}`} placeholder={`Enter ${f}`}/>
</label>)}</div>
<div className="modal-actions">
<button className="outline" onClick={()=>setModal(null)}>Cancel</button>
<button className="primary" onClick={()=>{const values={};
modal.fields.forEach(f=>values[f]=document.getElementById(`field-${f}`).value||`Demo ${f}`);
if(modal.key==='locations')Object.assign(values,{routers:0,status:'Active',guests:0});
if(modal.key==='routers')Object.assign(values,{status:'Online',uptime:'0d 00h',clients:0});
if(modal.key==='plans')Object.assign(values,{users:1,status:'Active'});
if(modal.key==='tickets')Object.assign(values,{id:`TKT-${Math.floor(2400+Math.random()*100)}`,created:'12 Dec 2026',status:'Open'});
addRecordWith(values);
}}>Add record</button>
</div>
</>}</div>
</div>}
 <Analytics />
 </div>;

 function addRecordWith(values){const k=modal.key;
const row={id:`DEMO-${Math.floor(1000+Math.random()*8999)}`,...values};
update(k,[row,...(data[k]||[])]);
setModal(null);
notify('Demo record added to this session.');
}
}
export default App;

