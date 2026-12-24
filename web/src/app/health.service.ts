import { HttpClient } from "@angular/common/http";
import {Injectable , inject } from "@angular/core";

@Injectable({providedIn : 'root'})
export class HealthService{
    private http = inject(HttpClient);

    getHealth(){
        return this.http.get<{status:string}>('http://localhost:3000/health');
    }
}
