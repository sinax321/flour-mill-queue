import { initializeApp } from "firebase/app";

import {
    getDatabase,
    ref,
    onValue,
    push,
    set,
    update,
    remove
} from "firebase/database";

/* ==========================================================================
   FIREBASE CONFIG
   ========================================================================== */

const firebaseConfig = {
    apiKey: "AIzaSyBr6v97pqgwOXIZCTCq6nmfEYzoDNucW48",
    authDomain: "flour-mill-queue.firebaseapp.com",
    databaseURL: "https://flour-mill-queue-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "flour-mill-queue",
    storageBucket: "flour-mill-queue.firebasestorage.app",
    messagingSenderId: "381970392128",
    appId: "1:381970392128:web:c944ebdbb434017d716ba5",
    measurementId: "G-ZKH8W3G6KW"
};

/* ==========================================================================
   INITIALIZE FIREBASE
   ========================================================================== */

const app = initializeApp(firebaseConfig);

const firebaseDb = getDatabase(app);

/* ==========================================================================
   REALTIME LISTENER SYSTEM
   ========================================================================== */

const listeners = new Set();

const queueRef = ref(firebaseDb, "flour_mill_queue");

onValue(queueRef, (snapshot) => {

    const data = snapshot.val();

    const queue = [];

    if (data) {

        Object.keys(data).forEach((key) => {

            queue.push({
                id: key,
                ...data[key]
            });

        });

    }

    // Sort oldest first
    queue.sort(
        (a, b) =>
            new Date(a.createdAt) -
            new Date(b.createdAt)
    );

    listeners.forEach((callback) => callback(queue));

});

/* ==========================================================================
   SUBSCRIBE
   ========================================================================== */

export function subscribeToQueue(callback) {

    listeners.add(callback);

    return () => {
        listeners.delete(callback);
    };

}

/* ==========================================================================
   ADD CUSTOMER
   ========================================================================== */

export async function addCustomer(customer) {

    const newCustomerRef = push(queueRef);

    await set(newCustomerRef, {
        customerName: customer.customerName,
        phone: customer.phone || "",
        grainType: customer.grainType || "",
        weight: customer.weight || "",
        notes: customer.notes || "",
        status: "pending",
        createdAt: new Date().toISOString()
    });

}

/* ==========================================================================
   UPDATE STATUS
   ========================================================================== */

export async function updateCustomerStatus(id, newStatus) {

    const customerRef = ref(
        firebaseDb,
        `flour_mill_queue/${id}`
    );

    await update(customerRef, {
        status: newStatus
    });

}

/* ==========================================================================
   DELETE CUSTOMER
   ========================================================================== */

export async function deleteCustomer(id) {

    const customerRef = ref(
        firebaseDb,
        `flour_mill_queue/${id}`
    );

    await remove(customerRef);

}

/* ==========================================================================
   FIREBASE STATUS
   ========================================================================== */

export function isFirebaseActive() {
    return true;
}