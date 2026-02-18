import { TranslatePipe } from './translate.pipe';
import { LanguageService } from '../services/language.service';

describe('TranslatePipe', () => {
  let mockLanguageService: Partial<LanguageService>;

  beforeEach(() => {
    mockLanguageService = {
      currentLang: 'hy'
    };
  });

  it('should create an instance', () => {
    const pipe = new TranslatePipe(mockLanguageService as LanguageService);
    expect(pipe).toBeTruthy();
  });
});
