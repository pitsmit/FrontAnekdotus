export class Anekdot {
  constructor(
    public readonly text: string,
    public readonly hasBadWords: boolean,
    public readonly lastModifiedDate: Date,
    public readonly id: number
  ) {}
}
