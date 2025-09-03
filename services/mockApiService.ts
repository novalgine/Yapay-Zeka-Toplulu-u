
import { User, Post, Comment, Badge, Rank } from '../types';

const badges: Badge[] = [
  { id: 1, name: "İlk Adım", description: "İlk gönderini oluşturdun!", icon: "🚀" },
  { id: 2, name: "Yardımsever", description: "İlk çözümünü sağladın!", icon: "💡" },
  { id: 3, name: "Topluluk Üstadı", description: "1000 Karma puanına ulaştın!", icon: "👑" },
];

const users: User[] = [
  { id: 1, name: "Ali Veli", handle: "aliveli", avatarUrl: "https://picsum.photos/seed/user1/100/100", rank: Rank.Mentor, karma: 1620, badges: [badges[0], badges[1], badges[2]], bio: "n8n ve otomasyon uzmanı. Topluluğa yardım etmeyi seviyorum.", createdAt: "2023-01-15T09:30:00Z" },
  { id: 2, name: "Ayşe Yılmaz", handle: "ayseyilmaz", avatarUrl: "https://picsum.photos/seed/user2/100/100", rank: Rank.Uzman, karma: 850, badges: [badges[0], badges[1]], bio: "LLM ve prompt mühendisliği ile ilgileniyorum.", createdAt: "2023-03-20T14:00:00Z" },
  { id: 3, name: "Can Demir", handle: "candemir", avatarUrl: "https://picsum.photos/seed/user3/100/100", rank: Rank.Geliştirici, karma: 410, badges: [badges[0]], bio: "Veri analizi ve otomasyon konularında kendimi geliştiriyorum.", createdAt: "2023-08-10T18:45:00Z" },
  { id: 4, name: "Zeynep Kaya", handle: "zeynepkaya", avatarUrl: "https://picsum.photos/seed/user4/100/100", rank: Rank.Uygulayıcı, karma: 155, badges: [], bio: "Yapay zekaya yeni başladım, öğreniyorum.", createdAt: "2024-02-01T11:00:00Z" },
  { id: 5, name: "Mehmet Öztürk", handle: "mehmetozturk", avatarUrl: "https://picsum.photos/seed/user5/100/100", rank: Rank.Cırak, karma: 45, badges: [], bio: "Merhaba dünya!", createdAt: "2024-05-10T20:00:00Z" },
];

const posts: Post[] = [
  { id: 1, authorId: 2, title: "n8n ile Google Sheets verisini anlık olarak nasıl işlerim?", channel: "n8n", tags: ["otomasyon", "google-sheets", "workflow"], status: 'solved', solutionId: 2, upvotes: 25, commentsCount: 3, createdAt: "2024-05-20T10:00:00Z", body: "Merhaba, n8n kullanarak bir Google Sheets dosyasındaki yeni satırları anlık olarak tetikleyip başka bir servise veri göndermek istiyorum. Trigger olarak ne kullanmalıyım ve akış nasıl olmalı?" },
  { id: 2, authorId: 4, title: "Prompt mühendisliğinde 'few-shot' tekniği nedir?", channel: "prompt", tags: ["llm", "prompt-engineering"], status: 'open', upvotes: 12, commentsCount: 2, createdAt: "2024-05-22T14:30:00Z", body: "Prompt yazarken 'zero-shot' ve 'few-shot' gibi terimler görüyorum. 'Few-shot' tekniği tam olarak ne işe yarar ve nasıl daha iyi sonuçlar alabilirim?" },
  { id: 3, authorId: 3, title: "LangChain Agent'ları için en iyi pratikler neler?", channel: "agent", tags: ["langchain", "python", "agent"], status: 'open', upvotes: 8, commentsCount: 1, createdAt: "2024-05-23T09:00:00Z", body: "Kendi özel tool'larımı kullanarak bir LangChain agent'ı oluşturuyorum. Agent'ın daha güvenilir ve tutarlı çalışması için hangi pratikleri önerirsiniz? Özellikle hata yönetimi ve state management konusunda yardıma ihtiyacım var." }
];

const comments: Comment[] = [
  { id: 1, postId: 1, authorId: 3, body: "Bunun için n8n'in 'Google Sheets Trigger' nodunu kullanabilirsin. 'On Row Added' seçeneği tam istediğin işi yapıyor.", upvotes: 5, createdAt: "2024-05-20T10:15:00Z", isSolution: false, avgPeerRating: 4.2 },
  { id: 2, postId: 1, authorId: 1, body: "Can'ın dediği doğru. Ek olarak, veriyi işledikten sonra aynı satıra bir 'işlendi' notu düşmek için 'Update Row' nodunu kullanmanı öneririm. Bu, aynı veriyi tekrar işlemeyi önler. Akış şöyle olabilir: Google Sheets Trigger -> Function Node (Veri işleme) -> HTTP Request (Servise gönderme) -> Google Sheets Update Node.", upvotes: 18, createdAt: "2024-05-20T11:00:00Z", isSolution: true, avgPeerRating: 4.9 },
  { id: 3, postId: 1, authorId: 2, body: "Harika cevap, çok teşekkürler Ali! Bu çok yardımcı oldu.", upvotes: 2, createdAt: "2024-05-20T11:30:00Z", isSolution: false, avgPeerRating: 4.5 },
  { id: 4, postId: 2, authorId: 1, body: "'Few-shot' prompting, modele doğru cevabı nasıl formatlaması gerektiğini birkaç örnekle göstermektir. Örneğin, bir metni özetlemesini istiyorsan, prompt'una 2-3 tane metin ve onun ideal özetini eklersin. Model bu örneklerden öğrenerek senin istediğin formatta ve kalitede bir çıktı üretir.", upvotes: 9, createdAt: "2024-05-22T15:00:00Z", isSolution: false, avgPeerRating: 4.8 },
  { id: 5, postId: 2, authorId: 3, body: "Çok mantıklı. Peki bu örnekleri nasıl formatlamalıyım? Özel bir syntax var mı?", upvotes: 1, createdAt: "2024-05-22T16:00:00Z", isSolution: false, avgPeerRating: 3.9 },
  { id: 6, postId: 3, authorId: 2, body: "Agent'larda ReAct (Reasoning and Acting) framework'ünü incelemeni tavsiye ederim. Her adımda agent'ın ne düşündüğünü ve hangi eylemi neden seçtiğini loglamak, debugging için çok faydalı oluyor.", upvotes: 4, createdAt: "2024-05-23T10:00:00Z", isSolution: false, avgPeerRating: 4.6 },
];

const simulateDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(data), 300));

export const api = {
  getUser: (id: number): Promise<User | undefined> => simulateDelay(users.find(u => u.id === id)),
  getUsers: (): Promise<User[]> => simulateDelay(users),
  getPosts: (): Promise<Post[]> => simulateDelay(posts),
  getPost: (id: number): Promise<Post | undefined> => simulateDelay(posts.find(p => p.id === id)),
  getCommentsForPost: (postId: number): Promise<Comment[]> => simulateDelay(comments.filter(c => c.postId === postId)),
};
