import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  getAvailableContactChannels,
  filterTrainingPrograms,
} from './studioLogic';
import { DEFAULT_SITE_CONFIG } from '../data/siteConfig';
import { DEFAULT_TRAINING_PROGRAMS } from '../data/programs';

test('validateEnquiryForm rejects empty or invalid phone numbers', () => {
  const res = validateEnquiryForm({
    name: '',
    phone: '12345',
    fitnessGoal: '',
    preferredTime: '',
    enquiryTopic: 'Explore membership options',
    message: '',
  });
  assert.equal(res.isValid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.fitnessGoal);
  assert.ok(res.errors.preferredTime);
});

test('validateEnquiryForm accepts valid Indian phone and required fields', () => {
  const res = validateEnquiryForm({
    name: 'Karthik Rajan',
    phone: '+91 98765 43210',
    fitnessGoal: 'Strength & Conditioning',
    preferredTime: 'Morning (5:30 AM – 9:00 AM)',
    enquiryTopic: 'Request a studio visit',
    message: 'Looking to visit near A2B Pudupalayam.',
  });
  assert.equal(res.isValid, true);
  assert.deepEqual(res.errors, {});
});

test('getAvailableContactChannels hides unprovided contact fields by default', () => {
  const channels = getAvailableContactChannels(DEFAULT_SITE_CONFIG.contact);
  assert.equal(channels.hasPhone, false);
  assert.equal(channels.hasWhatsapp, false);
  assert.equal(channels.hasInstagram, false);
  assert.equal(channels.hasGoogleReviews, false);
  assert.equal(channels.anyDirectContactConfigured, false);
});

test('buildWhatsAppEnquiryUrl returns null when owner phone is unconfigured and valid URL when configured', () => {
  const form = {
    name: 'Anitha S',
    phone: '9840011223',
    fitnessGoal: 'Cardio & General Fitness',
    preferredTime: 'Evening (5:00 PM – 8:30 PM)',
    enquiryTopic: 'Ask about current packages',
    message: 'Interested in unisex A/C studio timings.',
  };

  assert.equal(buildWhatsAppEnquiryUrl(form, ''), null);

  const url = buildWhatsAppEnquiryUrl(form, '9840099887');
  assert.ok(url && url.startsWith('https://wa.me/919840099887?text='));
  assert.ok(url.includes(encodeURIComponent('Anitha S')));
});

test('filterTrainingPrograms filters categories accurately', () => {
  const all = filterTrainingPrograms(DEFAULT_TRAINING_PROGRAMS, 'all');
  assert.equal(all.length, 5);

  const strength = filterTrainingPrograms(DEFAULT_TRAINING_PROGRAMS, 'strength');
  assert.equal(strength.length, 2);
  assert.ok(strength.every((p) => p.categoryGroup === 'strength'));
});
