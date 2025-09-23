class ApiError extends Error{

    constructor(statuscode,message="",errors=[],stack=""){

        super(message)
        this.statuscode=statuscode
        this.message=message
        this.errors=errors
        this.data=null
        this.success=false
        this.error=errors

        if(stack){
            this.stack=stack
        }
        else{
            Error.captureStackTrace(this, this.constructor)
        }

    }
}

export default ApiError;