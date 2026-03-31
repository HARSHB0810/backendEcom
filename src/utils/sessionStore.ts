interface SessionInfo{
    userId:number // user.id
    username:string,
    createdAt:Date,
    userAgent:string,
    ip:string
}

export class SessionStore{
     sessions = new Map<string,SessionInfo>() // <jti,info>
     userIndex = new Map<number,Set<string>>() // <userId,set of jti (to get the sessionInfo)>

    create(jti:string,info:SessionInfo){
        this.sessions.set(jti,info)
        let userSessions = this.userIndex.get(info.userId)
        if(!userSessions){
            userSessions = new Set()
            this.userIndex.set(info.userId,userSessions)
        }
        userSessions.add(jti)
    }
    
    delete(jti:string){ // delete is required to delete the specific session of the user here suppose a use logs out from his chrome and will get the jti from the token

        const session = this.sessions.get(jti)

        if(!session) return;

        this.sessions.delete(jti)

        const jtiSet = this.userIndex.get(session.userId)
        if(!jtiSet) return

        jtiSet.delete(jti)
    }

    lockUser(userId:number){
        // here imagine the admin has set of user list on frontend on click it sends a userId to backend req here 

        const jtiSet = this.userIndex.get(userId)

        if(!jtiSet) return

        jtiSet.forEach((jti) => this.sessions.delete(jti))

        this.userIndex.delete(userId)
    }

    get(jti:string){
        return this.sessions.get(jti)
    }
}

export const sessionStore = new SessionStore()