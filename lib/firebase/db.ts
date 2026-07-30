import { db } from './config';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { CheckupLead } from '../validations/checkup';

const LEADS_COLLECTION = 'checkupLeads';

export async function createPartialLead(data: Partial<CheckupLead>) {
  try {
    const newLeadRef = doc(collection(db, LEADS_COLLECTION));
    await setDoc(newLeadRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      completed: false,
    });
    return newLeadRef.id;
  } catch (error) {
    console.error('Error creating partial lead:', error);
    return null;
  }
}

export async function updatePartialLead(id: string, data: Partial<CheckupLead>) {
  try {
    const leadRef = doc(db, LEADS_COLLECTION, id);
    await updateDoc(leadRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error updating partial lead:', error);
    return false;
  }
}

export async function getLead(id: string) {
  try {
    const docRef = doc(db, LEADS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    console.error('Error getting lead:', error);
    return null;
  }
}
