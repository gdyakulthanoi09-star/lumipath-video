// Font hiển thị Be Vietnam Pro (đủ dấu tiếng Việt), thay Figtree mặc định của motioncraft.
import {loadFont as loadDisplay} from '@remotion/google-fonts/BeVietnamPro';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
loadDisplay('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['vietnamese', 'latin']});
loadMono('normal', {weights: ['400', '500'], subsets: ['latin']});
