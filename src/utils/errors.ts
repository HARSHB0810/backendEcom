import AppDataSource from "../datasource"

export class AppError extends Error{
    public readonly statusCode !:number
    public readonly isOperational !:boolean
   constructor(message:string,statusCode:number,isOperational:boolean = true){
    super(message)

    Object.setPrototypeOf(this,new.target.prototype)

    this.statusCode = statusCode
    this.isOperational = isOperational

    Error.captureStackTrace(this,this.constructor)
   }
}

export class NotFoundError extends AppError{
    constructor(resource:string = "Resource"){
        super(`${resource} not found`,404)
    }
}

export class ConflictError extends AppError{
    constructor(message:string = "Conflict Error"){
        super(message,409)
    }
}

export class BadRequest extends AppError{
    constructor(message:string = "Bad Request"){
        super(message,400)
    }
}

export class UnauthorizedError extends AppError{
    constructor(message:string = "Authentication Required"){
        super(message,401)
    }
}

export class ForbiddenError extends AppError{
    constructor(message:string = "cannot perform this action"){
        super(message,403)
    }
}