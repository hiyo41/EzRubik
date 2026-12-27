// Từ điển giao diện (Tiếng Việt). en.js có đúng bộ khóa này.
export default {
  code: 'vi',
  name: 'Tiếng Việt',
  meta: { description: 'Khối Rubik 3D tương tác, hướng dẫn giải từng bước cho người mới, tự đọc trạng thái khối sau mỗi nước, và câu chuyện về khối Rubik.' },
  nav: { studio: 'Phòng tập', basics: 'Cơ bản', guide: 'Giải', history: 'Câu chuyện' },
  hero: {
    eyebrow: 'Hướng dẫn tương tác',
    title1: 'Giải khối Rubik',
    title2: 'bằng chính đôi tay bạn.',
    sub: 'Xoay khối Rubik 3D ngay trên màn hình, làm theo hướng dẫn tự đọc trạng thái khối sau mỗi nước, và luôn có cách xử lý mỗi khi bạn bí.',
    scramble: 'Xáo trộn',
    solve: 'Giải hộ tôi',
    reset: 'Đặt lại',
    undo: 'Hoàn tác',
  },
  studio: {
    title: 'Phòng tập',
    keyboard: {
      title: 'Bàn phím',
      text: 'Gõ R, L, U, D, F hoặc B để xoay mặt đó theo chiều kim đồng hồ. Giữ Shift để xoay ngược chiều.',
    },
    drag: { title: 'Kéo để nhìn', text: 'Kéo ở vùng trống quanh khối Rubik để xoay khối và nhìn từ mọi phía.' },
    turn: { title: 'Kéo một ô để xoay lớp', text: 'Nhấn vào một ô màu rồi kéo sang ô bên cạnh để xoay lớp đó đúng một lần. Trên điện thoại, dùng các nút xoay phía dưới.' },
    slice: { title: 'Lớp giữa', text: 'Kéo một ô ở hàng hoặc cột giữa của một mặt để xoay lớp nằm giữa hai mặt (M, E, S).' },
    autoRotate: 'Tự xoay',
    open: 'Mở phòng mô phỏng',
    home: 'Về trang hướng dẫn',
    pad: { title: 'Nút xoay', hint: 'Chọn chiều xoay, rồi chạm vào một mặt.', cw: 'Thuận chiều kim đồng hồ', ccw: 'Ngược chiều kim đồng hồ', half: 'Xoay nửa vòng' },
    coach: 'Huấn luyện viên',
    status: {
      solved: 'Xong rồi. Giỏi lắm!',
      scrambled: 'Đã xáo trộn. Đến lượt bạn.',
      idle: 'Sẵn sàng khi bạn sẵn sàng.',
      busy: 'Đang giải…',
    },
    moveCount: '{n} nước đi',
  },
  basics: {
    title: 'Kiến thức cơ bản',
    intro: 'Sáu mặt, sáu viên giữa không bao giờ di chuyển và một bảng ký hiệu ngắn gồm các nước xoay. Chỉ thế thôi là hết khối Rubik.',
    partsTitle: 'Ba loại mảnh ghép',
    parts: [
      { name: 'Viên giữa', text: 'Một ô màu. Nó không bao giờ rời khỏi mặt của mình, nên mặt cũng được gọi theo màu của nó: viên giữa trắng luôn nằm đối diện viên giữa vàng.' },
      { name: 'Viên cạnh', text: 'Hai ô màu, tổng cộng 12 viên. Một viên cạnh nằm giữa hai viên giữa.' },
      { name: 'Viên góc', text: 'Ba ô màu, tổng cộng tám viên. Một viên góc nằm giữa ba viên giữa.' },
    ],
    colorsTitle: 'Sáu mặt',
    colorsIntro: 'Hãy cầm khối theo cùng một cách mỗi lần: trắng ở dưới, xanh lá ở trước, vàng ở trên. Khi đó cam nằm bên phải, đỏ bên trái và xanh dương ở phía sau.',
    colors: [
      { name: 'Trắng', face: 'D', full: 'Mặt dưới' },
      { name: 'Vàng', face: 'U', full: 'Mặt trên' },
      { name: 'Xanh lá', face: 'F', full: 'Mặt trước' },
      { name: 'Xanh dương', face: 'B', full: 'Mặt sau' },
      { name: 'Đỏ', face: 'L', full: 'Mặt trái' },
      { name: 'Cam', face: 'R', full: 'Mặt phải' },
    ],
    notationTitle: 'Ngôn ngữ các nước đi',
    notationIntro: "Mỗi chữ cái là một mặt. Xoay mặt đó theo chiều kim đồng hồ như khi bạn nhìn thẳng vào mặt ấy. Dấu phẩy trên đầu (') nghĩa là xoay ngược chiều, còn số 2 nghĩa là xoay hai lần.",
    notation: [
      { code: 'R', text: 'Mặt phải, xoay một phần tư vòng theo chiều kim đồng hồ.' },
      { code: "R'", text: 'Mặt phải, xoay một phần tư vòng ngược chiều kim đồng hồ.' },
      { code: 'R2', text: 'Mặt phải, xoay nửa vòng. Xoay chiều nào cũng được.' },
      { code: 'U', text: 'Mặt trên. Dùng để canh một viên vào đúng chỗ trước khi xoay.' },
      { code: 'F', text: 'Mặt trước, mặt đang hướng về phía bạn.' },
      { code: 'L', text: 'Mặt trái.' },
      { code: 'D', text: 'Mặt dưới.' },
      { code: 'B', text: 'Mặt sau.' },
    ],
    tryTitle: 'Chạm vào một nước đi để xem',
    factsTitle: 'Vì sao nó khó',
    facts: [
      { value: '43 triệu tỷ', label: 'Trạng thái có thể có. Chỉ một trong đó là đã giải xong.' },
      { value: '20', label: 'Nước đi luôn đủ để giải, từ bất kỳ vị trí nào.' },
      { value: '7', label: 'Bước trong phương pháp cho người mới.' },
      { value: '6', label: 'Phút để học công thức đầu tiên.' },
    ],
  },
  guide: {
    title: 'Từng bước một',
    intro: 'Xáo trộn khối rồi làm theo các bước. Hướng dẫn sẽ nhìn vào khối Rubik của bạn sau mỗi nước và cho biết nước tiếp theo.',
    stepLabel: 'Bước {n} trên {total}',
    goal: 'Mục tiêu',
    algorithm: 'Công thức',
    tipsTitle: 'Bí rồi? Đây là những lỗi thường gặp',
    showMe: 'Chỉ nước tiếp theo',
    playStep: 'Làm hộ tôi cả bước này',
    next: 'Bước tiếp theo',
    solvedTitle: 'Bạn đã giải xong!',
    solvedText: 'Mỗi mặt chỉ còn một màu. Hãy xáo trộn lần nữa và thử mà không cần hướng dẫn.',
    scramble: 'Xáo trộn',
    reset: 'Đặt lại',
    steps: {
      cross: {
        title: 'Tạo chữ thập trắng',
        goal: 'Bốn ô trắng của các viên cạnh nằm quanh viên giữa trắng ở mặt dưới, và ô màu kề bên của mỗi viên khớp với viên giữa của mặt đó.',
        body:
          '<p>Chữ thập trắng gồm bốn viên cạnh, chứ không phải bốn ô màu. Mỗi viên cạnh trắng có thêm một màu thứ hai, và màu đó phải nằm sát viên giữa cùng màu. Ví dụ viên cạnh trắng–xanh lá phải nằm giữa viên giữa trắng và viên giữa xanh lá.</p>' +
          '<p><strong>Cách làm:</strong> tìm một viên cạnh trắng. Viên nằm ở tầng trên với ô trắng hướng lên là trường hợp dễ: xoay mặt trên cho viên đó nằm ngay trên viên giữa trùng với màu thứ hai của nó, rồi xoay mặt bên đó hai lần. Viên cạnh sẽ rơi xuống tầng dưới với ô trắng hướng xuống.</p>' +
          '<p>Viên có ô trắng nằm ở mặt bên cần thêm một hoặc hai nước xoay trước để ô trắng hướng lên. Viên kẹt ở tầng giữa chỉ cần một nước xoay mặt bên để đưa ra. Bước này không có công thức cố định: hãy làm từng viên một, và nếu không chắc thì bấm "Chỉ nước tiếp theo" để hướng dẫn đưa từng nước đi một.</p>',
        alg: "Tự do — không có công thức cố định: mỗi viên cạnh trắng có con đường ngắn nhất của riêng nó.",
        tips: [
          'Nếu viên cạnh ở tầng trên với ô trắng hướng lên → đó là trường hợp dễ. Xoay mặt trên cho viên đó nằm trên đúng viên giữa của màu còn lại, rồi xoay mặt bên đó hai lần.',
          'Nếu viên cạnh ở tầng trên nhưng ô trắng nằm ở mặt bên → viên đó cần thêm một hoặc hai nước xoay trước khi ô trắng hướng lên. Hãy bấm "Chỉ nước tiếp theo" và làm theo từng nước một.',
          'Nếu viên cạnh trắng nằm ở tầng giữa → xoay một lần mặt đang hiện màu thứ hai của viên đó. Viên sẽ được đưa lên tầng trên để bạn canh vị trí.',
          'Nếu viên cạnh trắng ở tầng dưới nhưng ô trắng nằm ở mặt bên → viên đó bị lật ngược. Xoay mặt bên đó hai lần để đưa viên lên tầng trên, rồi đặt lại.',
          'Nếu chữ thập trông đã xong nhưng các màu ở mặt bên bị lệch → xoay mặt dưới. Khi mọi ô màu bên cạnh khớp với viên giữa kề bên, chữ thập mới thật sự hoàn thành.',
          'Nếu bạn cứ làm mất những viên đã đặt → bạn đang xoay một mặt bên ngay dưới viên đã đặt xong ở tầng dưới. Hãy xoay mặt dưới để đưa viên đó ra chỗ khác, xoay mặt bên, rồi xoay mặt dưới trở lại.',
          'Nếu bạn xoay cả khối để với tới một viên → hãy đặt khối trở lại: trắng ở dưới, xanh lá ở trước, vàng ở trên. Hãy xoay các mặt thay vì xoay cả khối, nếu không hướng dẫn sẽ không còn biết bạn đang ở đâu.',
        ],
      },
      corners: {
        title: 'Giải các viên góc trắng',
        goal: 'Cả mặt dưới là màu trắng, và hàng dưới cùng của mọi mặt bên khớp với viên giữa của mặt đó.',
        body:
          '<p>Mỗi viên góc có ba ô màu. Một viên góc trắng thuộc về tầng dưới, nằm giữa hai viên giữa trùng với hai màu còn lại của nó. Ví dụ viên góc trắng–xanh lá–đỏ nằm ở chỗ viên giữa trắng, xanh lá và đỏ gặp nhau.</p>' +
          "<p><strong>Cách làm:</strong> tìm một viên góc trắng ở tầng trên. Xoay mặt trên cho viên đó nằm ngay trên vị trí cần đặt, ở góc trước-phải-trên. Rồi lặp <code>R U R' U'</code> cho tới khi viên góc vào đúng chỗ với ô trắng hướng xuống. Cần 1, 3 hoặc 5 vòng, tuỳ vào hướng của ô trắng.</p>" +
          "<p>Nếu một viên góc trắng ở tầng dưới nhưng bị xoay sai hoặc sai vị trí, hãy xoay mặt dưới cho vị trí đó về góc trước-phải-dưới, rồi làm <code>R U R'</code> một lần. Viên góc sẽ được đưa lên tầng trên, và bạn lắp nó theo cách bình thường.</p>",
        alg: "R U R' U' — đặt viên góc ở vị trí trước-phải-trên rồi lặp lại cho tới khi đúng. Dùng R U R' một lần để đưa viên góc sai ra khỏi tầng dưới.",
        tips: [
          'Nếu viên góc không chịu vào chỗ → hãy kiểm tra nó có nằm ngay trên vị trí cần đặt, ở góc trước-phải-trên hay không. Đưa viên đến đó bằng cách xoay mặt trên, không xoay cả khối.',
          'Nếu bạn đã làm bốn nước hai hoặc bốn lần mà chưa thấy gì → đó là bình thường. Hãy tiếp tục: viên góc chỉ vào đúng chỗ sau số vòng lẻ (1, 3 hoặc 5).',
          "Nếu viên góc ở tầng trên nhưng bị xoay sai, ô trắng nằm ở mặt bên → đó là trạng thái bình thường trước khi viên vào chỗ. Giữ viên đó ngay trên vị trí cần đặt và lặp R U R' U' cho tới khi ô trắng hướng xuống.",
          "Nếu viên góc trắng ở tầng dưới nhưng bị xoay sai hoặc sai vị trí → xoay mặt dưới để đưa vị trí đó về góc trước-phải-dưới và làm R U R' một lần. Viên góc sẽ được đưa lên tầng trên.",
          'Nếu mặt trắng trông đã xong nhưng một ô ở hàng dưới của mặt bên bị sai → có hai viên góc bị hoán đổi. Lấy một viên ra, giải viên kia, rồi quay lại với viên này. Bước này chỉ xong khi hàng dưới cùng của mọi mặt bên đều khớp.',
          'Nếu bạn xoay khối để đưa viên góc về phía trước → hãy cầm lại đúng cách: trắng ở dưới, xanh lá ở trước, vàng ở trên. Bốn nước đó chỉ có tác dụng từ góc nhìn này.',
          'Nếu lặp lại nhiều lần mà không có gì thay đổi → bạn đang làm trên sai viên. Trước mỗi vòng, hãy kiểm tra viên cần giải đang nằm ở góc trước-phải-trên.',
        ],
      },
      middle: {
        title: 'Tầng giữa',
        goal: 'Hai tầng đã giải xong: mặt trắng ở dưới và hai hàng dưới của mọi mặt bên.',
        body:
          '<p>Tầng giữa có bốn viên cạnh, không viên nào có ô màu trắng hoặc vàng. Hãy tìm một viên ở tầng trên. Xoay mặt trên cho ô màu bên của viên đó khớp với viên giữa phía dưới, tạo thành hình chữ T nhỏ dựng đứng.</p>' +
          '<p>Ô màu nằm trên mặt vàng cho biết viên cạnh đi về đâu: sang bên trái hay bên phải chữ T.</p>' +
          "<ol><li>Nếu viên đi sang phải, làm <code>U R U' R' U' F' U F</code>.</li><li>Nếu viên đi sang trái, làm <code>U' L' U L U F U' F'</code>.</li></ol>" +
          '<p>Làm tới khi cả bốn viên vào chỗ. Các viên góc không hề bị đụng tới trong bước này.</p>',
        alg: "U R U' R' U' F' U F — khi viên cạnh đi sang phải. Khi đi sang trái: U' L' U L U F U' F'.",
        tips: [
          'Nếu viên cạnh đã ở tầng giữa nhưng sai vị trí hoặc bị lật ngược → đưa vị trí đó về trước-phải và làm công thức bên phải một lần. Viên cạnh sẽ bật ra, và bạn có thể đặt lại cho đúng.',
          'Nếu không tìm thấy viên nào không có màu trắng hoặc vàng → cả bốn viên đã ở tầng giữa rồi. Một trong đó đang sai chỗ: hãy lấy viên đó ra và làm lại.',
          'Nếu viên vào sai bên → bạn đã chọn trái/phải quá sớm. Nhìn ô màu trên mặt vàng: nó cho biết viên cạnh cần nằm sát viên giữa nào. Lấy viên ra và dùng công thức còn lại.',
          'Nếu mặt trắng bị tách rời → một nước xoay mặt bên sai chiều. Hãy bấm Hoàn tác và đi chậm lại, mỗi lần một ký tự.',
          'Nếu ô màu bên không khớp với viên giữa nào → chỉ xoay mặt trên mà thôi. Xoay mặt bên lúc này sẽ phá hỏng những tầng bạn đã giải.',
          'Nếu khối Rubik bị xoay lệch trong tay → hãy cầm lại đúng cách: trắng ở dưới, xanh lá ở trước, vàng ở trên. Công thức chỉ có tác dụng từ góc nhìn này.',
          'Nếu cùng một viên cứ quay trở lại → nó đang vào sai chỗ hoặc sai chiều. Hãy kiểm tra cả hai màu của viên với hai viên giữa mà nó phải nằm giữa.',
        ],
      },
      ollEdges: {
        title: 'Tạo chữ thập vàng',
        goal: 'Mặt vàng có chữ thập: cả bốn ô màu trên các viên cạnh của mặt này đều màu vàng. Các ô màu ở mặt bên chưa cần quan tâm.',
        body:
          '<p>Bước này không giải gì cả, chỉ lật các ô màu mà thôi. Hãy chỉ nhìn các ô vàng trên các viên cạnh ở mặt vàng. Chúng tạo thành một trong bốn hình: chấm (không có ô vàng nào), chữ L (hai ô cạnh nhau), đường thẳng hoặc chữ thập.</p>' +
          "<p><code>F R U R' U' F'</code> đưa bạn lên một cấp: từ chấm lên chữ L, từ chữ L lên đường thẳng, từ đường thẳng lên chữ thập. Trước mỗi vòng, chữ L phải nằm ở góc trái-phía sau của mặt vàng và đường thẳng phải nằm ngang từ trái sang phải. Nếu hình đang ở chỗ khác, chỉ xoay mặt vàng để đưa nó về đúng chỗ.</p>" +
          '<p>Xem hình, chỉnh vị trí, làm công thức, rồi xem lại. Lặp lại cho tới khi chữ thập xuất hiện.</p>',
        alg: "F R U R' U' F' — từ chấm lên chữ L, chữ L lên đường thẳng, đường thẳng lên chữ thập. Tối đa ba vòng.",
        tips: [
          'Nếu đã làm công thức mà hình không đổi → hình đã ở sai vị trí trước khi bạn bắt đầu. Xoay mặt vàng, đưa chữ L về góc trái-phía sau hoặc đường thẳng nằm ngang, rồi thử lại.',
          'Nếu không chắc đang thấy hình gì → hãy đếm số ô vàng trên các viên cạnh. Không có ô nào là chấm, hai ô cạnh nhau là chữ L, hai ô đối diện nhau là đường thẳng, bốn ô là chữ thập.',
          'Nếu mặt trắng bị tách rời → nước xoay mặt trước sai chiều. F là xoay theo chiều kim đồng hồ khi nhìn vào mặt trước, còn nước cuối F\' là ngược lại. Hãy hoàn tác và làm từng ký tự một.',
          'Nếu màu ở các cạnh bên của chữ thập bị lệch → đó là điều bình thường. Chưa có gì ở mặt bên cần quan tâm cho tới bước cuối.',
          'Nếu đã làm công thức ba lần mà vẫn chưa có chữ thập → hãy đếm lại các nước đi. Công thức có sáu nước, bắt đầu và kết thúc bằng nước xoay mặt trước.',
          'Nếu bạn nghiêng khối để xem các ô vàng → hãy đặt khối trở lại trước khi tiếp tục: trắng ở dưới, xanh lá ở trước, vàng ở trên. Công thức chỉ có tác dụng từ góc nhìn này.',
          'Nếu hình có thay đổi nhưng không bao giờ thành chữ thập → bạn đang bỏ qua bước chỉnh vị trí. Hãy chỉnh hình trước mỗi vòng, không chỉ trước vòng đầu.',
        ],
      },
      pllCorners: {
        title: 'Đặt các viên góc vàng đúng chỗ',
        goal: 'Mỗi viên góc vàng nằm giữa hai viên giữa tương ứng. Các viên góc có thể vẫn bị xoay sai, nên mặt vàng chưa hoàn thành.',
        body:
          '<p>Một viên góc đúng chỗ khi hai màu bên của nó khớp với hai viên giữa kề bên. Chưa cần quan tâm ô vàng đang hướng về phía nào.</p>' +
          "<p>Xoay mặt vàng cho đúng một viên góc duy nhất đúng chỗ. Đưa viên đó về góc trước-phải, rồi làm <code>U R U' L' U R' U' L</code>. Ba viên góc còn lại xoay vòng cho tới khi mỗi viên nằm giữa đúng hai viên giữa. Có thể bạn cần làm công thức hai lần.</p>" +
          "<p>Nếu chưa có viên góc nào đúng chỗ, hoặc có hai viên góc bị hoán đổi cho nhau, hãy làm <code>R U R' U' R' F R2 U' R' U' R U R' F'</code> một lần. Công thức này hoán đổi hai viên góc. Sau đó tiếp tục với công thức ở trên.</p>",
        alg: "U R U' L' U R' U' L — giữ nguyên viên góc trước-phải và di chuyển ba viên còn lại. Lặp lại cho tới khi mọi viên góc nằm đúng giữa hai viên giữa. Nếu chưa có viên nào đúng hoặc có hai viên bị hoán đổi, hãy làm R U R' U' R' F R2 U' R' U' R U R' F' một lần trước.",
        tips: [
          'Nếu mọi viên góc đều đúng chỗ nhưng các ô vàng lại hướng ra mặt bên → các viên đã đúng vị trí, chỉ chưa được xoay. Bước này đã xong, việc xoay là bước tiếp theo.',
          'Nếu chưa có viên góc nào đúng chỗ → làm R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\' một lần để hoán đổi hai viên góc, rồi tiếp tục với công thức chính.',
          'Nếu có hai viên góc đúng chỗ → hai viên còn lại bị hoán đổi cho nhau. Hãy làm R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\' một lần, rồi nhìn lại.',
          'Nếu bạn xoay cả khối để đưa viên góc về trước-phải → hãy xoay mặt vàng thay thế. Mặt trắng vẫn ở dưới và xanh lá vẫn ở phía trước.',
          'Nếu các viên góc cứ di chuyển mãi mà không vào đúng chỗ → kiểm tra viên góc ở trước-phải có thật sự đúng chỗ trước khi bạn bắt đầu hay không. Nếu chưa đúng, công thức sẽ di chuyển nhầm ba viên khác.',
          'Nếu viên góc đúng chỗ nhưng "bị ngược" → vẫn được tính là đã đúng vị trí. Một viên đúng vị trí khi hai màu bên của nó khớp, bất kể ô vàng hướng về đâu.',
          'Nếu mặt trắng hoặc tầng giữa bị hỏng → nước xoay L sai chiều. L\' là xoay ngược chiều kim đồng hồ của mặt trái, như khi bạn nhìn thẳng vào mặt trái. Hãy hoàn tác và thử lại.',
        ],
      },
      ollCorners: {
        title: 'Xoay các viên góc vàng',
        goal: 'Cả mặt vàng đồng một màu.',
        body:
          "<p>Bước này xoay từng viên góc cho tới khi ô vàng của nó hòa vào mặt vàng. Một chuỗi nước ngắn làm tất cả: <code>R' D' R D</code>.</p>" +
          "<p>Xoay mặt vàng cho một viên góc còn cần xoay nằm ở trước-phải. Làm <code>R' D' R D</code> hai hoặc bốn lần, cho tới khi ô vàng của viên đó hòa vào mặt vàng. Rồi dừng lại, chỉ xoay mặt vàng để đưa viên góc chưa giải tiếp theo về trước-phải, và lặp lại.</p>" +
          '<p>Phần còn lại của khối sẽ trông như bị xáo trộn trong lúc bạn làm. Không sao cả. Đừng dừng giữa chừng và đừng xoay mặt nào khác giữa hai viên góc. Khối Rubik sẽ tự hàn gắn khi viên góc cuối cùng được xoay xong.</p>',
        alg: "R' D' R D — lặp 2 hoặc 4 lần trên viên góc ở trước-phải, rồi xoay mặt vàng để đưa viên góc tiếp theo đến đó.",
        tips: [
          'Nếu khối trông như bị xáo trộn sau vài vòng → cứ tiếp tục. Lúc này chỉ có mặt vàng đang được giải; phần còn lại sẽ trở lại khi viên góc cuối cùng được xoay xong.',
          'Nếu bạn xoay cả khối để với tới viên góc tiếp theo → đừng làm vậy. Chỉ xoay mặt vàng. Xoay cả khối sẽ đổi mặt trước, và chuỗi nước không còn đúng nữa.',
          'Nếu ô vàng vẫn hướng ra bên sau bốn vòng → bạn đã dừng sớm hoặc làm thừa nước. Mỗi viên góc cần hai hoặc bốn vòng, không bao giờ là một, ba hoặc năm.',
          'Nếu mặt vàng đã xong nhưng phần khác của khối lộn xộn → bạn đã xoay mặt khác giữa hai viên góc, hoặc dừng trước khi viên cuối cùng xong. Hãy hoàn tác về đầu bước này và làm lại mà không ngắt quãng.',
          'Nếu viên góc ở trước-phải đã có màu vàng → hãy để yên nó. Xoay mặt vàng để đưa một viên chưa giải đến đó. Xoay viên đã xong sẽ làm hỏng viên đó.',
          'Nếu các nước đi có vẻ ngược → kiểm tra dấu phẩy trên đầu. R\' và D\' là xoay ngược chiều kim đồng hồ của mặt phải và mặt dưới, như khi bạn nhìn thẳng vào từng mặt.',
          'Nếu bị lạc giữa chừng → dùng Hoàn tác để quay về đầu bước này, chứ không phải về đầu lượt giải. Mọi thứ bạn làm trước bước này vẫn an toàn.',
        ],
      },
      pllEdges: {
        title: 'Canh các viên cạnh vàng',
        goal: 'Khối Rubik đã giải xong: mỗi mặt chỉ còn một màu.',
        body:
          '<p>Ba viên cạnh vàng đang lệch, hoặc cả bốn. Xoay mặt vàng cho ít nhất một viên cạnh nằm giữa hai viên giữa trùng với hai màu của nó. Thường thì đã có sẵn một viên đúng.</p>' +
          "<p>Đặt khối sao cho viên đúng đó nằm ở phía sau, rồi làm <code>R U' R U R U R U' R' U' R2</code>. Ba viên còn lại dịch một chỗ. Kiểm tra khối: nếu chưa xong, chỉnh lại như cũ và làm công thức thêm lần nữa.</p>" +
          '<p>Nếu cả bốn viên đều sai, hãy làm công thức một lần ở bất kỳ vị trí. Khi đó sẽ có một viên đúng, và bạn có thể tiếp tục.</p>',
        alg: "R U' R U R U R U' R' U' R2 — giữ viên cạnh phía sau và di chuyển ba viên còn lại. Tối đa hai vòng.",
        tips: [
          'Nếu làm công thức mà khối chưa xong → vẫn còn một viên cạnh sai chỗ. Xoay mặt vàng để tìm viên đúng, đặt nó ở phía sau, và làm công thức lại.',
          'Nếu không tìm thấy viên nào đúng → làm công thức một lần ở bất kỳ vị trí, rồi nhìn lại. Lúc này sẽ có một viên đúng.',
          'Nếu bạn đặt viên đúng ở phía trước hoặc mặt bên → công thức sẽ di chuyển nhầm ba viên khác. Viên đúng phải nằm ở phía sau.',
          'Nếu mặt trắng bị tách rời → nước xoay mặt phải sai chiều, hoặc bạn quên R2 cuối cùng. Hãy hoàn tác và đếm: tổng cộng mười một nước, nước cuối là nửa vòng.',
          'Nếu khối đã giải xong chỉ trừ mặt vàng bị xoay lệch → chỉ cần xoay mặt vàng cho thẳng lại. Bạn đã làm được rồi.',
          'Nếu bạn xoay khối để đưa viên cạnh về phía sau → hãy xoay mặt vàng thay thế. Mặt trắng vẫn ở dưới và xanh lá vẫn ở trước.',
          'Nếu hai vòng vẫn chưa giải xong → kiểm tra viên cạnh ở phía sau có khớp cả hai viên giữa trước mỗi vòng hay không. Một viên "gần đúng" chỉ trông đúng từ một mặt.',
        ],
      },
    },
  },
  history: {
    title: 'Vì sao khối Rubik ra đời',
    intro: 'Nó không sinh ra để làm một trò chơi đố vui.',
    timeline: [
      {
        year: '1974',
        title: 'Một mô hình dạy học',
        text: 'Ernő Rubik, một kiến trúc sư kiêm giáo viên ở Budapest, muốn có một mô hình đơn giản để cho sinh viên thấy các vật thể sắp xếp với nhau trong không gian ba chiều như thế nào. Ông làm một khối gỗ nhỏ xoay được mọi mặt, rồi phát hiện mình không thể trả nó về trạng thái ban đầu. Ông mất khoảng một tháng để giải nó lần đầu tiên. Ông gọi nó là "Bűvös kocka", nghĩa là "Khối Ma thuật".',
      },
      {
        year: '1975',
        title: 'Được cấp bằng sáng chế ở Hungary',
        text: 'Ngày 30 tháng 1 năm 1975, Rubik nộp đơn đăng ký sáng chế ở Hungary. Bằng sáng chế được cấp năm 1977, và đến lúc đó ông đã cải tiến cơ chế để khối xoay mượt mà mà không bị tách rời.',
      },
      {
        year: '1977',
        title: 'Lần đầu bán ở Hungary',
        text: 'Những khối đầu tiên đến các cửa hàng đồ chơi ở Hungary vào cuối năm 1977, mỗi khối kèm một cuốn sách hướng dẫn nhỏ. Không ai quảng cáo cho nó. Mọi người trao nó cho bạn bè, và nó đi từ tay người này sang tay người khác cho tới khi cửa hàng hết hàng.',
      },
      {
        year: '1980',
        title: 'Cơn sốt toàn cầu',
        text: "Công ty Mỹ Ideal Toy Corp mua quyền và ra mắt khối trên toàn thế giới vào năm 1980 với cái tên mới: Rubik's Cube. Nó bán nhanh hơn cả tốc độ sản xuất, và các bản nhái lấp đầy chỗ trống. Khoảng 100 triệu khối, chính hãng và nhái, đã được bán ra tới năm 1982.",
      },
      {
        year: '1982',
        title: 'Giải vô địch thế giới đầu tiên',
        text: 'Budapest tổ chức giải vô địch thế giới đầu tiên vào tháng 6 năm 1982. Minh Thai, 16 tuổi, đến từ Los Angeles, đã thắng với thời gian 22,95 giây. Đến lúc đó cơn sốt đã hạ nhiệt, và trong một thời gian khối Rubik gần như biến mất khỏi các cửa hàng.',
      },
      {
        year: '2004',
        title: 'Speedcubing trưởng thành',
        text: 'Internet kết nối những người chơi khối Rubik trở lại. Hiệp hội Khối Rubik Thế giới (World Cube Association) được thành lập năm 2004 và vẫn là nơi đặt ra luật thi đấu, lưu giữ kỷ lục. Mỗi năm lại có trò chơi mới, khối Rubik mượt hơn và phương pháp nhanh hơn.',
      },
      {
        year: '2010',
        title: "Con số của Chúa",
        text: 'Năm 2010, một nhóm nhỏ các nhà toán học chứng minh rằng mọi trạng thái đều có thể giải trong tối đa 20 nước đi. Con số đó được người ta thắc mắc suốt hàng chục năm và được đặt biệt danh là "con số của Chúa" (God\'s number).',
      },
      {
        year: 'Hiện nay',
        title: 'Vẫn đang xoay',
        text: 'Đến năm 2024, đã có hơn 500 triệu khối Rubik được bán ra. Những người giải nhanh nhất thế giới hiện hoàn thành trong khoảng ba giây, và kỷ lục mới được lập mỗi năm.',
      },
    ],
    legacy: {
      title: 'Nó đã trở thành gì',
      text: 'Khối Rubik ngày nay vừa là một môn thể thao, vừa là sở thích và công cụ giảng dạy. Người chơi speedcubing thi đấu trên khối 3×3 và hơn một chục trò chơi khác, từ 2×2 tới 7×7. Phần lớn người chơi không bao giờ dự giải: họ gặp nhau ở các câu lạc bộ trường học và nhóm trực tuyến, chia sẻ công thức và giúp người mới qua lần giải đầu tiên, cũng chính là mục đích của hướng dẫn này.',
    },
  },
  glossary: {
    title: 'Bảng chú giải',
    intro: 'Những từ bạn sẽ nghe từ các cuber khác.',
    items: [
      { term: 'Công thức (Algorithm)', text: 'Một chuỗi nước đi cố định, di chuyển những viên nhất định và để yên phần còn lại. Người chơi hay gọi tắt là "alg".' },
      { term: 'Xáo trộn (Scramble)', text: 'Một chuỗi nước đi ngẫu nhiên làm xáo khối Rubik. Trong giải đấu, mọi người ở cùng một vòng đều nhận cùng một chuỗi xáo trộn.' },
      { term: 'Ký hiệu (Notation)', text: "Các chữ cái dùng để ghi lại nước đi: R, L, U, D, F và B, kèm dấu ' và số 2 cho các biến thể." },
      { term: 'Tầng (Layer)', text: 'Một lớp của khối Rubik: trên, giữa hoặc dưới. Phương pháp cho người mới giải từng tầng một.' },
      { term: 'Mặt (Face)', text: 'Một trong sáu mặt phẳng của khối, gọi theo màu viên giữa: mặt trắng, mặt xanh lá, v.v.' },
      { term: 'Viên giữa (Centre)', text: 'Một ô màu duy nhất ở giữa một mặt. Viên giữa không bao giờ di chuyển, nên nó quyết định nơi mỗi viên khác phải nằm.' },
      { term: 'Viên cạnh (Edge)', text: 'Viên có hai ô màu. Có tất cả 12 viên, và bốn viên nằm quanh mỗi viên giữa.' },
      { term: 'Viên góc (Corner)', text: 'Viên có ba ô màu. Có tất cả tám viên, mỗi góc khối một viên.' },
      { term: 'F2L', text: 'Hai tầng đầu (First Two Layers). Phương pháp nhanh hơn, giải cùng lúc một viên góc và một viên cạnh của tầng giữa.' },
      { term: 'OLL', text: 'Định hướng tầng cuối (Orientation of the Last Layer): xoay các viên của tầng cuối cho mặt đó lên cùng một màu.' },
      { term: 'PLL', text: 'Hoán vị tầng cuối (Permutation of the Last Layer): đưa các viên của tầng cuối về đúng chỗ.' },
      { term: 'Trigger', text: "Một chuỗi ngắn, thường là bốn nước, xuất hiện đi xuất hiện lại trong nhiều công thức. R U R' U' là trigger phổ biến nhất." },
      { term: 'Sune', text: "Một công thức cho tầng cuối rất nổi tiếng: R U R' U R U2 R'. Nhiều phương pháp nhanh được xây dựng trên nó." },
      { term: "Con số của Chúa (God's number)", text: 'Số nước đi lớn nhất cần thiết để giải bất kỳ trạng thái nào. Với khối 3×3, con số đó là 20.' },
      { term: 'PB (kỷ lục cá nhân)', text: 'Lần giải nhanh nhất của bạn. Ngay cả nhà vô địch thế giới cũng luôn theo dõi PB và chạy đuổi với một PB mới.' },
      { term: 'Nhìn trước (Look-ahead)', text: 'Chuẩn bị các nước tiếp theo trong khi tay vẫn đang xoay. Nó quan trọng hơn cả việc xoay nhanh.' },
      { term: 'WCA', text: 'Hiệp hội Khối Rubik Thế giới (World Cube Association), thành lập năm 2004. WCA đặt luật và lưu giữ kỷ lục của các giải đấu chính thức.' },
      { term: 'Finger trick', text: 'Cách xoay một mặt chỉ bằng một ngón tay thay vì cả bàn tay. Nó giúp công thức nhanh và mượt hơn.' },
    ],
  },
  footer: {
    tagline: 'Học giải khối Rubik, mỗi lần một nước đi.',
    credit: 'Dành cho cộng đồng người chơi khối Rubik.',
    source: 'Mã nguồn trên GitHub',
  },
};
