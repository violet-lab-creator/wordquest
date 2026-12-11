'use strict';
const words = [
['important','重要な','adjective','/ɪmˈpɔːrtənt/','This is an important question.','これは重要な質問です。'],
['environment','環境','noun','/ɪnˈvaɪrənmənt/','We must protect the environment.','私たちは環境を守らなければなりません。'],
['improve','改善する','verb','/ɪmˈpruːv/','I want to improve my English.','英語を上達させたいです。'],
['experience','経験','noun','/ɪkˈspɪriəns/','It was a great experience.','素晴らしい経験でした。'],
['necessary','必要な','adjective','/ˈnesəseri/','Sleep is necessary for good health.','健康には睡眠が必要です。'],
['knowledge','知識','noun','/ˈnɑːlɪdʒ/','Knowledge is power.','知識は力なり。'],
['decide','決める','verb','/dɪˈsaɪd/','We must decide today.','今日決めなければなりません。'],
['remember','覚えている','verb','/rɪˈmembər/','I remember her name.','私は彼女の名前を覚えています。'],
['different','異なる','adjective','/ˈdɪfrənt/','We have different ideas.','私たちは異なる考えを持っています。'],
['future','未来','noun','/ˈfjuːtʃər/','Think about your future.','自分の未来について考えてください。'],
['practice','練習する','verb','/ˈpræktɪs/','I practice English every day.','私は毎日英語を練習します。'],
['understand','理解する','verb','/ˌʌndərˈstænd/','I understand the question.','私は質問を理解しています。'],
['beautiful','美しい','adjective','/ˈbjuːtɪfəl/','This is a beautiful park.','ここは美しい公園です。'],
['usually','たいてい','adverb','/ˈjuːʒuəli/','I usually walk to school.','私はたいてい歩いて学校へ行きます。'],
['journey','旅','noun','/ˈdʒɜːrni/','We enjoyed our journey.','私たちは旅を楽しみました。'],
['choose','選ぶ','verb','/tʃuːz/','Choose your favorite color.','好きな色を選んでください。'],
['healthy','健康な','adjective','/ˈhelθi/','She is healthy.','彼女は健康です。'],
['quickly','素早く','adverb','/ˈkwɪkli/','He finished his work quickly.','彼は素早く仕事を終えました。'],
['culture','文化','noun','/ˈkʌltʃər/','I want to learn about Japanese culture.','日本の文化について学びたいです。'],
['believe','信じる','verb','/bɪˈliːv/','I believe you.','私はあなたを信じます。']
].map(([id,meaning,pos,ipa,example,translation])=>({id,meaning,pos,ipa,example,translation,level:'中学基礎'}));

const kana = ['イン|ポー|タント','エン|ヴァイ|ロンメント','イン|プルー|ヴ','イク|スピア|リエンス','|ネ|サセリー','|ナ|リッジ','ディ|サイ|ド','リ|メン|バー','|ディ|ファレント','|フュー|チャー','|プラ|クティス','アンダー|スタン|ド','|ビュー|ティフル','|ユー|ジュアリー','|ジャー|ニー','|チューズ|','|ヘル|シー','|クイッ|クリー','|カル|チャー','ビ|リーヴ|'];
words.forEach((w,i)=>w.kana=kana[i].split('|'));
