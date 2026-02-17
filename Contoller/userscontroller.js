import { UserList } from "../Model/usersModel.js"

export function handelUsers(req,resp){
    const userData= UserList();
    resp.render('users',{users:userData})
}