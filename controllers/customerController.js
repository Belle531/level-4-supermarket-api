import { pool} from '../db/cn.js'

export const getCustomer = async (req, res) => {

    const sql = 'SELECT * FROM customer'
    const customers = await pool.query(sql);
    // customers = [customer1, customer2, customer3]
    res.json(customers)
}

export const editCustomer = async (req, res) => {
    // localhost:3000/customer/3
    // Body  new information

    const id = req.params.id
    const { name, phone, email } = req.body;
    const sql = `UPDATE customer
    SET name = ${name},
    phone = ${phone},
    email = ${email}
    WHERE id = ${id}`
    const result = await pool.query(sql);
    res.json({message: "User updated!"})
}

export const createCustomer = async (req, res) => {

    // Expects { name, phone, email } in req.body
    const { name, phone, email } = req.body;
    const sql = `INSERT INTO customer (name, phone, email) VALUES ('${name}', '${phone}', '${email}')`;
    const result = await pool.query(sql);

    res.json({message: "Customer created!"})
}

export const deleteCustomer = async (req, res) => {
        const {id} = req.params
        //const id = req.params.id

        const sql = `DELETE FROM customer WHERE customer_id = ${id}`
        const result = await pool.query(sql);
        res.json({message: "User deleted!"});
    }

    // createCustomer - post - INSERT INTO -body
   // deleteCustomer -delete -DELETE - params (url)
