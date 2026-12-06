import test from 'node:test';
import assert from 'node:assert/strict';
import {validateBooking,localDate} from '../src/care/booking.ts';
import {whatsappUrl} from '../src/care/config.ts';
const valid={parentName:'Taylor Lane',phone:'+91 98765 43210',email:'taylor@example.com',petName:'Milo',petType:'Dog',breed:'Mixed breed',service:'boarding',date:'2027-01-10',time:'10:30',notes:''};
test('booking preview accepts a complete request without promising service availability',()=>{assert.deepEqual(validateBooking(valid,['boarding'],'2027-01-09'),{});});
test('booking validation rejects missing details, bad contact data and unknown services',()=>{const errors=validateBooking({...valid,parentName:' ',phone:'abc',email:'invalid',petName:'',petType:'Unknown',breed:'',service:'made-up'},['boarding'],'2027-01-09');for(const field of ['parentName','phone','email','petName','petType','breed','service'])assert.ok(errors[field],field);});
test('booking dates reject past or nonexistent dates and times reject invalid hours',()=>{assert.ok(validateBooking({...valid,date:'2027-01-08'},['boarding'],'2027-01-09').date);assert.ok(validateBooking({...valid,date:'2027-02-31'},['boarding'],'2027-01-09').date);assert.ok(validateBooking({...valid,time:'25:00'},['boarding'],'2027-01-09').time);assert.ok(validateBooking({...valid,notes:'x'.repeat(2001)},['boarding'],'2027-01-09').notes);assert.equal(localDate(new Date(2027,0,9,23,30)),'2027-01-09');});
test('WhatsApp remains unavailable without a valid configured number and includes an encoded greeting',()=>{assert.equal(whatsappUrl(''),'');assert.equal(whatsappUrl('business phone'),'');const url=whatsappUrl('+91 98765 43210');assert.ok(url.startsWith('https://wa.me/919876543210?text='));assert.match(decodeURIComponent(url),/Hi Paw & Pine!/);});
