// Vendors
import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class SignalService {
  readonly language = signal<string>("");
  public readlanguage = this.language.asReadonly();
  constructor() {}
}
