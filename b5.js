const phoneBooks =[];
const addContact =(name, phone, email)=>{
    const contact = {name, phone, email};
    phoneBooks.push(contact);
};
const displayContact=()=>{
    console.log("Danh ba dien thoai: ");
    phoneBooks.forEach((contact, index)=>{
        console.log(`&{index+1} Ten: ${contact.name}`)
    });
};